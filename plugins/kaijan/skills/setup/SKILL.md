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
Skip decisions already made. Say “test driver” throughout. On first mention, explain that
the Kaijan program on a Mac tests the application in a browser.
A repository alone is enough to start. Reuse the application, repository
and testing goal the person already supplied. Ask only for missing choices or consent.
Use the current signed-in Workspace throughout. Never ask the person to
choose a Workspace, suggest switching, or move the host or test driver to another
Workspace during setup. If the account or Workspace changed outside setup,
read the current choices again before continuing. Keep pending saves and
recovery requests bound to their original account and Workspace.

After discovery, briefly show what is ready and what still needs a decision
for the account, repository, test driver and application. Resolve the repository
before prompting about a test driver or reporting its offline status. Skip completed
steps. Show only the next unresolved decision. If everything is ready,
summarize the saved setup without asking again or rewriting it.

Reuse any sign-in completed during installation.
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

If the connection is still unverified, stop at sign-in. A working plugin
does not establish that a test driver is online.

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
test driver, Environment, `engineAction` and `environmentAction` to show the
relevant status beside each choice.
Keep the saved choices separate from what the person wants for this Run.

## Connect a test driver

Match `defaults.engineId` against `kaijan_engine_list` to identify the
saved test driver. Registration alone does not establish a preference.
Respect an explicit choice and reuse a suitable saved test driver. If it is
offline, offer to start it or use another test driver for this request.
Keep unavailable preferences intact.

Ask “Which test driver would you like to use?” Label each option with its name,
Online or Offline and Saved when applicable. Add “This Mac” only for a
verified local match. Offer “Connect a new test driver” and “Finish later”.
Recommend a test driver only when it can reach the app. Online status or a
saved preference alone cannot establish access. When access is unknown,
keep the options neutral. Ask before choosing even the only online test driver.

If no test driver is available, offer to connect one here or resume later.
If a test driver belongs to another Workspace, explain that it is unavailable
for this setup and leave it alone. Ask before installing or starting a
test driver unless already requested. Saved Plans, Executions and screenshots
remain available offline.

### Install or resume on this Mac

If the person declines installation, startup or browser approval, stop at
that step. Explain what remains and leave completed choices intact. On
resume, check the selected Mac and service profile for an installation,
running process and pending approval. Continue a pending approval or reuse
the running test driver. Start an existing stopped test driver without reinstalling.
Keep its registration and saved name, including any rename.

For a new Apple Silicon Mac that can reach the application, use the
installer from that service’s **Downloads**. Confirm the service and
published command first. If unavailable, report the missing command.
Let registration assign the name. Never ask for a name or pass a name
override, even with an older installer.

Run the installer or launcher in a **new visible Terminal window on the
selected Mac**, independent of the chat. Use Terminal’s `do script` without
a target window via `osascript`. Pass verified paths and values as separate
arguments and use `quoted form of` for each. Never interpolate user text
into executable code. Use the correct service profile (`KAIJAN_PROFILE=qa`
for QA). If automation is unavailable or the Mac is remote, give the
safely quoted command to run in a new Terminal there.

If installation starts the test driver, leave it running. If an older installer
finishes successfully and prints a separate start command, verify it
against Downloads and use it only after confirming there is no process
or pending approval. Recheck both after any interruption before retrying.
Keep foreground mode. Do not install a service or enable automatic startup.

Have the person approve registration for the current Workspace in the
browser if required. Recheck `kaijan_engine_list` for the intended test driver
in that Workspace. Report Online only on a verified match. If the match
is uncertain or offline, explain what is pending. Use the returned name
and, when available, point to Settings for renaming. The chat can end
while Terminal stays open. Keep the window open to receive work.
Press Control-C there to stop the test driver. Closing it may stop it too.

## Choose a browser Environment

For the connected repository, check linked choices and use
`kaijan_environment_list` to confirm the target. Preserve a saved choice even
when unreachable. Explain the problem before offering alternatives.

If the application requires a username and password, call them the
“test account”. Reserve “sign-in” for Kaijan. Before entry, warn the person
never to put test account credentials in shared Variables, chat or on the test driver.
Use only a verified private, masked field for that application in Insight.
If private entry is unavailable or uncertain, explain what is missing
and leave test account setup pending. Do not request the values or report
readiness for a test that needs them.

For first-time repository setup, including resume, wait until the intended
test driver is Online. If registration is pending or the test driver is offline,
stop here and explain how to resume.

- If a linked Environment matches, reuse it by ID. If several match, ask
  which to use.
- If none matches, direct the person to **Kaijan Insight → Settings →
  Environments** in the same account and Workspace. Ask them to declare the
  application there for this repository. For a test account, follow the private
  entry check above. If it cannot be verified, stop before entry.
  Pause until they return. Recheck the connection, `kaijan_setup_get` for the
  same repository and `kaijan_environment_list`. If the link is still missing,
  explain what remains in Insight and stop.

During first setup, skip chat address collection and offers to save preferences.
Report readiness from the fresh read without saving preferences or starting
a test. Finish here for setup alone.

### Explicit address changes after setup

Confirm the application address in this conversation unless already
confirmed. Reuse the matching linked Environment by ID. If several match,
ask which to use. Do not create a copy on resume.

If the address is missing, look for a running preview tied to this
repository, such as a preview link on the selected pull request or a
running server in the matching checkout. A documented port or public
homepage alone does not identify the running build. A loopback address
points to the computer running the test driver. A response on another computer
does not prove access from there.

Show each URL with its source and reachability from the selected test driver,
such as “Preview · Access unverified”. Offer a custom URL. Include a suggested address in the
review before saving. If no candidate is supported, ask for the running app URL.
If the person needs to come back later,
keep the repository ID, objective and completed steps. Resume with a fresh
setup read when the person supplies the URL. Apply the same private entry check
before directing the person to enter test account credentials.

Check `recentEnvironmentSaves` on the repository setup read before any new
save on resume. Reuse a confirmed result.
If the request is unclear or the result changed, review the list and ask
for a choice. A missing receipt does not prove failure. Keep Environment
requests separate from Run requests.

## Review proposed changes

Before creating or linking an Environment or saving choices, summarize
the repository, test driver and application URL. Identify what will change.
For each choice the person wants to save, explain its scope before asking
for confirmation. A saved test driver applies across the Workspace. A saved
application Environment applies only to this repository. New requests from
Codex, Claude Code and GitHub use the saved choices unless the person
specifies another target. To change the test driver, return to Kaijan setup
in the coding agent. To change the application, open **Settings →
Environments → Edit repositories** in Insight and use the personal selection
for that repository. If the screen still labels it **My default**, use that
label only to locate the control. Do not suggest saving a preference.

For `@kaijan test this`, check that the browser Environment is linked to
the repository and remind the member to serve the PR changes there.
If it is missing or incompatible, the commenter can choose a linked browser
Environment for that request in Insight. A one-time choice leaves saved
choices unchanged.
Ask “Save these changes?” with “Save changes”, “Edit choices” and
“Cancel”. Use one confirmation for the proposed
changes. Honor explicit instructions already given and keep one-time
choices separate. If the person pauses, resume from a fresh setup read.

To save a name and HTTP(S) address without test account credentials, use `kaijan_setup_environment` with
expectedUserId, expectedWorkspaceId, repositoryId, a fresh requestId
and a `choice` containing `action` set to `save`, `name` and `target.initialURL`.
Saving leaves preferences unchanged. Reuse the returned Environment.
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
name, saved test driver, application (Environment) and address when
known. Distinguish saved readiness from verified access to the app.
Point to **Insight → Settings → Repository setup** in the same Workspace.
When the service’s Insight origin is known, link to
`/settings?setupRepository=<repositoryId>` there. If sign-in drops the selection,
choose the same full repository name in Repository setup. Explain which
saved choices should match. Only claim a match after checking Insight.

If a setup tool is unavailable, name it and check the connected service
and organization. Use **Settings → Test drivers** to check registration or
**Repositories** to check access. Resume with a fresh setup read when
the tool is available.

For a one-time selection, check `kaijan_setup_get` again with the repository
ID and only the explicit overrides. Report this Run’s readiness separately.
If the person asked for planning, hand the ready choices to
[Plan tests](../plan-tests/SKILL.md) with the original objective and the
one-time choices. For repository-free work use
[Configurations](../configurations/SKILL.md) and the selected test driver.
For a full Run, carry the objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
