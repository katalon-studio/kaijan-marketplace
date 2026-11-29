# Private login parameters

## Save an app login to Test Environment Config

In Codex, when the person chooses to save an approved app account from a local
environment file, use the command for the selected Test Environment.

### Cloud Test Environment

Use the Environment ID returned by Core and its saved browser URL. Set revision
zero on the first local save.

```sh
"$PLUGIN_ROOT/capabilities/runtime/node" "$PLUGIN_ROOT/scripts/configuration.mjs" save \
  --from-file /absolute/path/to/approved.env \
  --id ENVIRONMENT_ID --revision 0 \
  --name "App test account" --application https://app.example.com \
  --secret email=APP_TEST_EMAIL --secret password=APP_TEST_PASSWORD
```

The Client uses these settings when the assigned Environment ID and URL match.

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

Use the plugin directory containing this guide as `PLUGIN_ROOT` and the same
Kaijan environment as the chat. The command saves the named file variables
under the specified keys and prints the Configuration name, ID and revision.
Include each approved sign-in host on another domain with `--host` on first save.

To replace selected values, repeat `save --from-file ... --secret ...` with
`--id` and `--revision` from the latest Configuration read. Supply only the
secret fields you want to replace. The command keeps the other settings.
Use the saved environment ID in the next Plan and choose the saved Configuration if
more than one matches. A save applies to new operations. See the
[Run steps](../skills/run-test/SKILL.md#restart-after-an-app-login-change) when
the person needs to continue testing after a login change.
