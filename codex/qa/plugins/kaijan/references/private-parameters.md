# Private login parameters

## Save an app login to Test Environment Config

On the execution machine, use the command for the selected Test Environment
and the person's chosen sign-in method.

### Cloud Test Environment

Use the Environment ID returned by Core and its saved browser URL. Set
`PLUGIN_ROOT` to the [installed Engine's package directory](#save-or-update-either-login).
Choose one of the two first-save commands below. If saved login fields will
be used on another approved sign-in host, include its `--host` on this first
save. Later field updates keep the saved host list.

For manual browser sign-in, create the local Configuration with revision zero:

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" save \
  --id ENVIRONMENT_ID --revision 0 \
  --name "Browser Environment" --application APPLICATION_URL
```

Start `kaijan-engine --reuse-browser ENVIRONMENT_ID --sign-in` and sign in
through the Chromium window. If you choose to save approved login fields on
the first save, use the file-based command below.

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" save \
  --from-file /absolute/path/to/approved.env \
  --id ENVIRONMENT_ID --revision 0 \
  --name "App test account" --application https://app.example.com \
  --secret email=APP_TEST_EMAIL --secret password=APP_TEST_PASSWORD
```

The Engine uses these settings when the assigned Environment ID and URL match.

### Local Test Environment

Use the application ID from the local setup.

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" save \
  --from-file /absolute/path/to/approved.env \
  --aut-id APPLICATION_ID \
  --name "App test account" --application https://app.example.com \
  --secret email=APP_TEST_EMAIL --secret password=APP_TEST_PASSWORD
```

### Save or update either login

On the execution machine, set `PLUGIN_ROOT` to the installed package that
owns the Configuration. For a Local Test Environment, use the installed
plugin directory. For a cloud Test Environment, use the standalone Engine's
npm package directory. After the global install shown on the QA installation
page, locate the Engine with the same npm installation:

```sh
PLUGIN_ROOT="$(npm root --global)/kaijan-engine"
```

If you passed an explicit prefix to npm when installing, set `CLIENT_PREFIX`
to that directory and run:

```sh
PLUGIN_ROOT="$(npm root --global --prefix "$CLIENT_PREFIX")/kaijan-engine"
```

The Configuration save command saves the named file variables
under the specified keys and prints the Configuration name, ID and revision.
For a Local Test Environment, the first save also accepts `--host` for each
approved sign-in host on another domain.

On the execution machine, get the saved Configuration name, ID and revision
from the same installed profile:

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" read \
  --id CONFIGURATION_ID
```

For a cloud Environment, use its Environment ID. To replace selected values,
repeat `save --from-file ... --secret ...` with the returned `--id` and
`--revision`. Supply only the secret fields you want to replace. The command
keeps the other settings.
Use the saved environment ID in the next Plan and choose the saved Configuration if
more than one matches. A save applies to new operations. See the
[Run steps](../skills/run-test/SKILL.md) when
the person needs to continue testing after a login change.
