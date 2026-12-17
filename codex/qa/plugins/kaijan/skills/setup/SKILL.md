---
name: setup
description: Set up Kaijan, check the signed-in organization and prepare the selected application for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use ordinary chat for Setup.
Reuse the application, repository and testing goal the person already supplied.

Reuse the installed Kaijan MCP connection. Check `loki_connection_status`
for the service, member and organization. Use the host’s OAuth sign-in only if
needed. If a Run creation or refresh reply was lost,
[recover that request](../plan-tests/SKILL.md#recover-an-interrupted-request) before
checking readiness, changing setup or starting another Run.

## Check a connected repository

For new repository work and resumed setup, call `kaijan_setup_get` without
arguments. Match the intended repository to a configured entry in this
Organization. Keep its repositoryId across steps. If missing, check GitHub
access and selection in **Repositories**. If ambiguous, ask which connection
to use. After an organization change, resolve the connection again.

Call `kaijan_setup_get` with just `repositoryId` first. Name the saved
Engine and Environment and explain any `engineAction` or `environmentAction`.
Keep the saved choices separate from what the person wants for this Run.

## Connect an Engine

Check `kaijan_engine_list` for this connection. Respect the person's choice.
If the saved Engine is offline, offer to restart it or use an Engine they
choose for this request. A single online alternative does not replace it.
For a repository with no saved or explicit Engine, show available names
and states and ask which can open the application. For repository-free
work with no explicit choice, use the only online Engine if there is one.
Otherwise help the person choose or start an Engine. Core can still open
saved Plans, Executions and screenshots offline.

If the list is empty, compare the organization in chat with the one printed
by the Engine. Let the person choose where the Task belongs. If they
switch Organizations, sign in there and recheck the repository, Engines and
Environments before continuing with the original objective. To switch
the running Engine, follow the [connection guide](references/provider-setup.md).

Before installing or resuming an interrupted installation, check the
selected Mac for an existing installation, running process and pending
browser approval in the correct service profile. Resume approval or start
the existing Engine where possible. For a first installation on an Apple
Silicon Mac that can reach the application, use the one-command installer
and start command from that service’s **Downloads**. Use `KAIJAN_PROFILE=qa`
for QA. If the installer is missing, confirm the service and report which
command is unavailable.
Have the person approve the intended Organization in the browser.
Recheck the Engine list for registration and online status before reporting
success. The Engine can run on a different Mac from the chat.

## Choose a browser Environment

For the connected repository, check linked choices and use
`kaijan_environment_list` to confirm the target. If the address is missing,
keep the repository ID, objective and completed steps. Resume with a fresh
setup read when the person supplies the URL. Keep private login fields
on the Engine using [Configurations](../configurations/SKILL.md).

To save a name and HTTP(S) address without login details, use `kaijan_setup_environment` with
expectedUserId, expectedWorkspaceId, repositoryId, a fresh requestId
and a `choice` containing `action` set to `save`, `name` and `target.initialURL`.
Saving leaves defaults unchanged. Reuse the returned Environment.
If given choices, ask which to select or
link. Keep the same member, Organization and repository. Use a fresh request
ID and a `choice` with the confirmed `select` or `link` action, exact
`environmentId`, `revision` and `target.initialURL`. Preserve other links.

Retry an uncertain save with the identical ID and arguments in the original
connection. To recover by ID, send the same scope and request ID with
`choice.action` set to `recover`.
If the original reply asked for a choice, retry or recovery asks again
without creating or linking an Environment. Call `kaijan_environment_list`,
confirm the repository and address with the person, then use `select` or
`link` with the current ID, revision, target and a new request ID.

Check `recentEnvironmentSaves` on the repository setup read when resuming.
If the request is unclear or the result changed, review the list and ask
for a choice. A missing receipt does not prove failure. Keep Environment
requests separate from Run requests.

## Confirm readiness

Use `kaijan_setup_save` with `repositoryId` and only the fields the member
wants to remember. Their engineId applies across this organization and
`environmentId` only to this repository. Reread with just `repositoryId`
after saving. Report saved readiness and any remaining action.
If a setup tool is unavailable, name it and check the connected service
and organization. Use **Settings → Engines** to check registration or
**Repositories** to check access. Resume with a fresh setup read when
the tool is available.

For a one-time selection, check `kaijan_setup_get` again with the repository
ID and only the explicit overrides. Report this Run’s readiness separately.
If the person asked for planning, hand the ready choices to
[Plan tests](../plan-tests/SKILL.md) with the original objective and the
one-time choices. For repository-free work use
[Configurations](../configurations/SKILL.md) and the selected Engine.
For a full Run, carry the objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
