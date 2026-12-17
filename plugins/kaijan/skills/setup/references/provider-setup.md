# Kaijan connections

## Managed sign-in

Use the host’s sign-in for the installed Kaijan MCP server. Call
`kaijan_connection_status` with an empty object to verify the account and
organization. Use `loki_connection_status` only if the server lists just
the older name. Core runs inference for Plans and Executions. The Kaijan Engine
signs in separately on the machine that operates the application.

## Switch a running Engine

On the Mac that runs Engine, use `kaijan-engine workspace switch --to WORKSPACE_ID`.
Use the organization ID from the current Kaijan connection. Prefix the command with KAIJAN_PROFILE=qa for the QA service.
For a local service, use the profile and Core origin from its Engine start
instructions. The browser opens the organization approval. Ask the person to
approve the intended organization, then recheck kaijan_engine_list.

## Disconnect

When the person asks to disconnect this host, call `loki_disconnect` with an
empty object. This revokes this host’s grant. To sign out the Kaijan Engine,
stop its running process. Append `--sign-out` to the command that started
it. Keep the same archive or installed version and the same profile. This
revokes the Engine grant. Confirm which connection to disconnect if the
request is ambiguous.
