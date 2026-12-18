---
name: setup
description: Set up Kaijan from a GitHub repository name or URL, resume setup or check whether an application is ready for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use the host’s native interactive question
control for each decision when available, otherwise ask in plain chat.
Ask one short question at a time, from repository selection through final
review. Put the action or value first in each option, followed by only the
facts needed to choose, separated by ·. Don’t repeat the options in prose
or add a recommendation sentence. Mark one option “Recommended” only when
verified facts support it. When uncertain, present neutral choices without
conditional advice. Allow free text for other values and offer “Finish later”
where applicable. Wait for an answer. A preselection is not consent.
Skip decisions already made. Use “Engine” throughout and briefly explain
that it runs tests on a computer the first time it comes up.
A repository alone is enough to start. Reuse the application, repository
and testing goal the person already supplied. Ask only for missing choices or consent.
Use the current signed-in Workspace throughout. Never ask the person to
choose a Workspace, suggest switching, or move the host or Engine to another
Workspace during setup. If the account or Workspace changed outside setup,
read the current choices again before continuing. Keep pending saves and
recovery requests bound to their original account and Workspace.

After discovery, briefly show what is ready and what still needs a decision
for the account, repository, Engine and application. Resolve the repository
before prompting about an Engine or reporting its offline status. Skip completed
steps. Show only the next unresolved decision. If everything is ready,
summarize the saved setup without asking again or rewriting it.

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
If no repository was named for repository setup, suggest the current
checkout’s full GitHub name when available and let the person confirm or
choose another. Label options with full names and verified context such as
“Current checkout” or “Connected”. If ambiguous, ask which connection to use.

If the full name is missing, check the GitHub owner before suggesting access.
Use the Workspace’s verified GitHub owner or compare read-only GitHub owner
IDs and types for the requested repository and a connected one. Never infer
ownership from the Workspace name or its internal ID.

- **Same owner.** Explain that the repository isn’t selected. Offer to guide
  a maintainer through **Settings → Repositories**. Search, refresh the list
  if needed and check the current GitHub installation’s access only if it’s
  still missing. Select the repository and choose **Save selection**. Other
  members can ask a maintainer. Recheck the list with `kaijan_setup_get`.
- **Different owner.** Explain that this Workspace cannot add the requested
  repository. Skip access and installation instructions. Suggest a relevant
  connected repository by full name and wait for confirmation, or finish later.
- **Owner unknown.** Ask for the full GitHub URL if it would help, or offer
  to check **Settings → Repositories** together. Leave setup pending if unsure.

Continue only with a confirmed match in the current list. Keep its
`repositoryId` across steps.

Call `kaijan_setup_get` with just `repositoryId` first. Use the saved
Engine, Environment, `engineAction` and `environmentAction` to show the
relevant status beside each choice.
Keep the saved choices separate from what the person wants for this Run.

## Connect an Engine

Match `defaults.engineId` against `kaijan_engine_list` to identify the
saved Engine. Registration alone does not establish a preference.
Respect an explicit choice and reuse a suitable saved Engine. If it is
offline, offer to start it or use another Engine for this request.
Keep unavailable preferences intact.

Ask “Which Engine would you like to use?” Label each option with its name,
Online or Offline and Saved when applicable. Add “This Mac” only for a
verified local match. Offer “Connect a new Engine” and “Finish later”.
Recommend an Engine only when it can reach the app. Online status or a
saved preference alone cannot establish access. When access is unknown,
keep the options neutral. Ask before choosing even the only online Engine.

If no Engine is available, offer to connect one here or resume later.
If an Engine belongs to another Workspace, explain that it is unavailable
for this setup and leave it alone. Ask before installing or starting an
Engine unless already requested. Saved Plans, Executions and screenshots
remain available offline.

Before installing or resuming an interrupted installation, check the
selected Mac for an existing installation, running process and pending
browser approval in the correct service profile. Resume approval or start
the existing Engine where possible. For a first installation on an Apple
Silicon Mac that can reach the application, use the one-command installer
and start command from that service’s **Downloads**. Use `KAIJAN_PROFILE=qa`
for QA. If the installer is missing, confirm the service and report which
command is unavailable.

### Name a new Engine

Only for first registration, ask “What would you like to name your Engine?”
Offer the selected Mac’s computer name (read with `scutil --get ComputerName`
on that Mac), a freshly generated four-character uppercase letter and digit
code like `03DH` and a custom name via free text. Skip unavailable or taken
suggestions. Label the actual values “Computer name” and “Generated”.
Mention once that the name appears in Workspace settings. Trim names,
require 1–64 characters without control or format characters and flag
duplicates in the Engine list. Never send a suggested name before selection.
Preserve existing registrations and pending approvals without a name override.

### Start in Terminal

After consent, start the Engine in the foreground in a **new visible Terminal
window on the selected Mac**, independent of the chat’s command session.
Use Terminal’s `do script` without a target window via `osascript`. Pass the
verified launcher path and values as separate arguments to the script and
use `quoted form of` for each when building the shell command. Use the
correct service profile explicitly. Set `KAIJAN_ENGINE_NAME` only for a
confirmed new Engine name, scoped to that command. Never interpolate user text
into executable code. Leave the window open. Do not install a service,
detach the process or enable automatic startup. If automation is unavailable
or the Mac is remote, give the safely quoted command to run in a new
Terminal there. Check for a running process before retrying.

Have the person approve registration for the current Workspace in the browser
if required. Recheck `kaijan_engine_list` and verify the intended Engine is
online before reporting success. Explain that the chat can end while Terminal
stays open. Keep that window open to receive work. Press Control-C there to
stop the Engine. Closing the window may stop it too.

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

Show each URL with its source and reachability from the selected Engine,
such as “Preview · Access unverified”. Offer a custom URL. Include a suggested address in the
review before saving. If no candidate is supported, ask for the running app URL.
If the person needs to come back later,
keep the repository ID, objective and completed steps. Resume with a fresh
setup read when the person supplies the URL. Keep private login fields
on the Engine using [Configurations](../configurations/SKILL.md).

Check `recentEnvironmentSaves` on the repository setup read before any new
save on resume. Reuse a confirmed result.
If the request is unclear or the result changed, review the list and ask
for a choice. A missing receipt does not prove failure. Keep Environment
requests separate from Run requests.

## Review proposed changes

Before creating or linking an Environment or saving defaults, summarize
the repository, Engine and application URL. Identify what will change
and what will be remembered. An Engine default applies across this
Workspace. An application default applies only to this repository.
Show the linked Environment as **My default**. Explain that Codex, Claude Code
and GitHub use this personal choice for new repository requests. For
`@kaijan test this`, check that it is a linked browser Environment and
remind the member to serve the PR changes there. If it is missing or
incompatible, the commenter can choose a linked browser Environment for
that request in Insight. To change future requests, use **Settings →
Environments → Edit repositories → My default** or save it here.
A one-time choice leaves the default unchanged.
Ask “Save these changes?” with “Save changes”, “Edit choices” and
“Cancel”. Use one confirmation for the proposed
changes. Honor explicit instructions already given and keep one-time
choices separate. If the person pauses, resume from a fresh setup read.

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
wants to remember. Reread with just `repositoryId`
after saving. Report saved readiness and any remaining action.

For repository setup alone, finish after checking saved readiness without starting tests. Give the full repository
name, saved Engine, application (Environment) and address when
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
