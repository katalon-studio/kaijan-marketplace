---
name: setup
description: Set up Kaijan from a GitHub repository name or URL, resume setup or check whether an application is ready for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use ordinary chat for Setup.
A repository alone is enough to start. Reuse the application, repository
and testing goal the person already supplied. Ask only for missing choices or consent.
Describe the computer that opens the app and the app address in plain language.

Check `kaijan_connection_status` on the installed Kaijan MCP connection
for the service, member and organization. If the server lists only
`loki_connection_status`, use that name instead. Do not retry an access
or service error under another name. Use the host’s OAuth sign-in only if
needed. If authorization expired or refresh failed, guide the person to
sign back in to that same connection. Keep QA on QA. Local capabilities
cannot confirm cloud setup. If neither status tool is available,
check the host’s registered connections. An enabled server alone does not
prove sign-in. Give the sign-in action for that server, then ask the person
to reopen the original prompt in a fresh chat. Do not diagnose an expired
grant from missing tools alone. Recheck the account and Workspace on resume.

If a Run creation or refresh reply was lost,
[recover that request](../plan-tests/SKILL.md#recover-an-interrupted-request) before
checking readiness, changing setup or starting another Run.

## Check a connected repository

For new repository work and resumed setup, call `kaijan_setup_get` without
arguments. Match the full owner/repository from the name or GitHub URL
against `fullName` in this Workspace. Never match by short name alone.
Keep its `repositoryId` across steps. If missing, check GitHub
access and selection in **Repositories**. If ambiguous, ask which connection
to use. After an organization change, resolve the connection again.

Call `kaijan_setup_get` with just `repositoryId` first. Name the saved
Engine and Environment and explain any `engineAction` or `environmentAction`.
Keep the saved choices separate from what the person wants for this Run.

## Connect an Engine

Check `kaijan_engine_list` for this connection. Respect the person's choice.
If the saved Engine is offline, offer to restart it or use an Engine they
choose for this request. A single online alternative does not replace it.
For a repository
with no saved or explicit Engine, suggest an online computer that can
reach the intended app and ask for confirmation. If unclear, show the
available names and states and ask which computer can open the app. For repository-free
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
`kaijan_environment_list` to confirm the target. Preserve a saved choice even
when unreachable. Explain the problem before offering alternatives.

If the address is missing, look for a running preview tied to this
repository, such as a preview link on the selected pull request or a
running server in the matching checkout. A documented port or public
homepage alone does not identify the running build. A loopback address
points to the computer running the Engine. A response on another computer
does not prove access from there.

Suggest the best supported URL, explain its source and say whether access
from the selected computer was verified. Confirm a suggested address before
saving. If no candidate is supported, ask for the running app URL.
If the person needs to come back later,
keep the repository ID, objective and completed steps. Resume with a fresh
setup read when the person supplies the URL. Keep private login fields
on the Engine using [Configurations](../configurations/SKILL.md).

Check `recentEnvironmentSaves` on the repository setup read before any new
save on resume. Reuse a confirmed result.
If the request is unclear or the result changed, review the list and ask
for a choice. A missing receipt does not prove failure. Keep Environment
requests separate from Run requests.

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

## Confirm readiness

Use `kaijan_setup_save` with `repositoryId` and only the fields the member
wants to remember. Explain before saving that `engineId` applies across this Workspace and
`environmentId` only to this repository. Reread with just `repositoryId`
after saving. Report saved readiness and any remaining action.

For repository setup alone, finish after checking saved readiness without starting tests. Give the full repository
name, saved computer (Engine), application (Environment) and address when
known. Distinguish saved readiness from verified access to the app.
Point to **Insight → Settings → Repository setup** in the same Workspace.
When the service’s Insight origin is known, link to
`/settings?setupRepository=<repositoryId>` there. If sign-in drops the selection,
choose the same full repository name in Repository setup. Explain which
saved choices should match. Only claim a match after checking Insight.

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
