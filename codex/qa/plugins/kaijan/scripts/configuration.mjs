// Local operator command. The file's values never become MCP arguments.
import { constants } from "node:fs";
import { open, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { isAbsolute, join, resolve } from "node:path";
import process from "node:process";
import { parseArgs, parseEnv, TextDecoder } from "node:util";
import { pathToFileURL } from "node:url";
import { bindProfileState } from "./profile-state.mjs";
import { resolveRuntimeBuild } from "./runtime-profile.mjs";

async function readEntries(path, mappings) {
  const file = await open(path, constants.O_RDONLY | constants.O_NONBLOCK);
  try {
    if (!(await file.stat()).isFile())
      throw Error("Expected an environment file");
    const contents = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.readFile(),
    );
    const environment = parseEnv(contents);
    return new Map(
      mappings.map((mapping) => {
        const matched = /^([^=]+)=([A-Za-z_][A-Za-z0-9_]*)$/.exec(mapping);
        if (!matched || !Object.hasOwn(environment, matched[2]))
          throw Error("Missing mapped value");
        const [, key, variable] = matched;
        if (!environment[variable]) throw Error("Missing mapped value");
        return [key, { key, secret: true, value: environment[variable] }];
      }),
    );
  } finally {
    await file.close();
  }
}

async function openConfigurationStore(root, { existingOnly = false } = {}) {
  const build = resolveRuntimeBuild(
    JSON.parse(await readFile(join(root, "loki-build.json"), "utf8")),
  );
  if (
    process.env.LOKI_CORE_ORIGIN &&
    process.env.LOKI_CORE_ORIGIN !== build.coreOrigin
  )
    throw Error("Profile mismatch");
  const directory =
    build.host === "claude_code"
      ? process.env.LOKI_CLAUDE_STATE_DIR
      : process.env.LOKI_CODEX_STATE_DIR;
  if (directory !== undefined && !isAbsolute(directory))
    throw Error("Expected an absolute state directory");
  const { state } = await bindProfileState(
    build,
    directory === undefined ? [] : ["--state", directory],
    homedir(),
  );
  // eslint-disable-next-line no-restricted-syntax -- Fixed library in the installed package.
  const { ConfigurationStore } = await import(
    pathToFileURL(join(root, "capabilities/library/api.mjs")).href
  );
  if (existingOnly && !(await ConfigurationStore.exists(state)))
    throw Error("No Configuration is saved");
  return ConfigurationStore.open(state);
}

function configurationSummary({ id, revision, name }) {
  return { id, revision, name };
}

async function readConfiguration(root, args) {
  const {
    values: { id },
  } = parseArgs({ args, options: { id: { type: "string" } } });
  if (!id) throw Error("Select a Configuration ID");
  const store = await openConfigurationStore(root, { existingOnly: true });
  try {
    return configurationSummary(store.read(id));
  } finally {
    store.close();
  }
}

async function saveConfiguration(root, args) {
  const { values } = parseArgs({
    args,
    options: {
      "from-file": { type: "string" },
      name: { type: "string" },
      application: { type: "string" },
      "aut-id": { type: "string" },
      host: { type: "string", multiple: true },
      secret: { type: "string", multiple: true },
      id: { type: "string" },
      revision: { type: "string" },
    },
  });
  const {
    "from-file": file,
    "aut-id": autId,
    name,
    application,
    host,
    secret,
    id,
  } = values;
  const revision =
    values.revision === undefined ? undefined : Number(values.revision);
  const creating = id === undefined || values.revision === "0";
  if (
    creating
      ? !name ||
        !application ||
        (id === undefined ? revision !== undefined : !id)
      : !id ||
        !Number.isSafeInteger(revision) ||
        revision < 1 ||
        name !== undefined ||
        application !== undefined ||
        host !== undefined ||
        autId !== undefined
  )
    throw Error(
      "Select a new application or an existing Configuration revision",
    );
  let entries;
  if (file && secret?.length) {
    entries = await readEntries(file, secret);
    if (entries.size !== secret.length) throw Error("Use each field once");
  } else if (id && creating && file === undefined && secret === undefined) {
    // A first save at the Core Environment ID can use interactive browser sign-in.
    entries = new Map();
  } else {
    throw Error("Select the file and fields");
  }

  const store = await openConfigurationStore(root);
  try {
    const previous = creating
      ? { name, application, autId, allowedHosts: host ?? [], entries: [] }
      : store.read(id);
    for (const { key, secret: hidden, value } of previous.entries) {
      if (!entries.has(key))
        entries.set(key, { key, secret: hidden, ...(hidden ? {} : { value }) });
    }
    const saved = store.save(
      {
        name: previous.name,
        application: previous.application,
        ...(previous.autId ? { autId: previous.autId } : {}),
        allowedHosts: previous.allowedHosts,
        entries: [...entries.values()],
      },
      id,
      revision,
    );
    return configurationSummary(saved);
  } finally {
    store.close();
  }
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command !== "read" && command !== "save")
    throw Error("Select read or save");
  const operation = command === "read" ? readConfiguration : saveConfiguration;
  const result = await operation(resolve(import.meta.dirname, ".."), args);
  process.stdout.write(JSON.stringify(result) + "\n");
} catch {
  // File, parser, and store errors can contain input values.
  process.stderr.write(
    command === "read"
      ? "Configuration could not be read. Use read --id CONFIGURATION_ID in the profile that saved it.\n"
      : "Configuration was not confirmed. Use read --id CONFIGURATION_ID to check for a saved Configuration and get its revision for an update.\n" +
          "For the first local save of a cloud browser Environment, use save --id ENVIRONMENT_ID --revision 0 --name NAME --application URL.\n" +
          "For a file-based login, check --from-file FILE and --secret FIELD=VARIABLE.\n",
  );
  process.exitCode = 1;
}
