# Kaijan connections

## Managed sign-in

Follow the [Setup connection check](../SKILL.md) first. If the host reports
sign-out, stop there for authorization. Otherwise call
`kaijan_connection_status` with an empty object to verify the account and
organization. Use `loki_connection_status` only if the server lists just
the older name. Confirm sign-in using the [current connection](../SKILL.md#confirm-readiness)
before checking for a test driver. Core runs inference for Plans and Executions. The test driver
signs in separately on the machine that operates the application.

## Disconnect

When the person asks to disconnect this host, call `loki_disconnect` with an
empty object. This revokes this host’s grant. To sign out the test driver,
stop its running process. Append `--sign-out` to the command that started
it. Keep the same archive or installed version and the same profile. This
revokes the test driver grant. Confirm which connection to disconnect if the
request is ambiguous.
