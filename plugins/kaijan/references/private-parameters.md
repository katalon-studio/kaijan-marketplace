# Private login parameters

For a saved Environment’s variables or test account, use
[Insight → Settings → Environments](../skills/configurations/SKILL.md#edit-a-saved-environment).
The commands below manage a separate local Configuration, even when it uses
the same Environment ID.

## Save a local browser login

On the execution machine, use the Environment ID returned by Core and its
saved browser URL. Use the same Engine version and profile as the organization
onboarding command. The examples below use a downloaded QA archive. Set
`ENGINE_ARCHIVE` to its absolute path.

### Manual browser sign-in

Create the local Configuration with revision zero.

```sh
KAIJAN_PROFILE=qa npx --package "$ENGINE_ARCHIVE" kaijan-engine configuration save \
  --id ENVIRONMENT_ID --revision 0 \
  --name "Browser Environment" --application APPLICATION_URL
```

Start the same Engine with the saved Environment and sign in through the
Chromium window.

```sh
KAIJAN_PROFILE=qa npx --package "$ENGINE_ARCHIVE" kaijan-engine \
  --reuse-browser ENVIRONMENT_ID --sign-in
```

### Save or update login fields

On the first save, add `--host` for each approved sign-in host other than
the saved application host. Later field updates keep the saved host list.

```sh
KAIJAN_PROFILE=qa npx --package "$ENGINE_ARCHIVE" kaijan-engine configuration save \
  --from-file /absolute/path/to/approved.env \
  --id ENVIRONMENT_ID --revision 0 \
  --name "App test account" --application https://app.example.com \
  --secret email=APP_TEST_EMAIL --secret password=APP_TEST_PASSWORD
```

To update selected fields, read the existing Configuration with the same
Engine profile.

```sh
KAIJAN_PROFILE=qa npx --package "$ENGINE_ARCHIVE" kaijan-engine configuration read \
  --id ENVIRONMENT_ID
```

Repeat `configuration save --from-file ... --secret ...` with the returned
ID and revision. Supply only the fields you want to replace. The command
keeps the other settings. The Engine uses the Configuration when the assigned
Environment ID and URL match. A save applies to new operations. See the
[Run steps](../skills/run-test/SKILL.md) to continue after a login change.

### Earlier globally installed Engine releases

For an earlier unscoped Engine, use the commands from that release. Set
`PLUGIN_ROOT` to `$(npm root --global)/kaijan-engine`. If you installed
with a custom prefix, use `npm root --global --prefix "$CLIENT_PREFIX"`
to find the package directory.

Use the package's Node runtime and Configuration script with the same
`save` or `read` arguments. For example:

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" read \
  --id ENVIRONMENT_ID
```

For interactive browser sign-in, append `--reuse-browser ENVIRONMENT_ID
--sign-in` to the earlier release's Engine startup command.
