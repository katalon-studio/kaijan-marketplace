# Kaijan connections

## Managed sign-in

Use Codex's sign-in for the installed Kaijan MCP server. Call
`loki_connection_status` with an empty object to verify the account and
workspace. Core runs inference for Plans and Runs. The Kaijan Engine
signs in separately on the machine that operates the application.

When the person asks to disconnect Codex, call `loki_disconnect` with an
empty object. This revokes the Codex grant. To sign out the Kaijan Engine,
stop its running process and run the same Engine executable with `--sign-out`
(for an npm installation, `kaijan-engine --sign-out`). This revokes the Engine grant. Confirm which connection to
disconnect if the request is ambiguous.
