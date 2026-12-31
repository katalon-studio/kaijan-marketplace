---
name: setup
description: Set up Kaijan from a GitHub repository name or URL, resume setup, check application readiness or update this Mac’s Kaijan test driver when asked. If this guide moved, refresh the installed plugin list and reopen Setup from the active version. Never substitute a repository copy.
---

# Set up Kaijan

For an explicit test driver update, check sign-in below, then go directly
to [Update the installed test driver](#update-the-installed-test-driver).
Skip repository setup. Ordinary setup, startup and status checks never
trigger a manual update.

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
Stay in the signed-in Workspace throughout setup. Never ask the person to
choose a Workspace, suggest switching, or move the host or test driver.
After any connection change, read choices again. Keep pending saves and
recovery requests bound to their original service, account and Workspace.

After discovery, briefly show what is ready and what still needs a decision
for the account, repository, test driver and application. Resolve the repository
before prompting about a test driver or reporting its offline status. Skip completed
steps. Show only the next unresolved decision. If everything is ready,
summarize the saved setup without asking again or rewriting it. For a
resumed setup, offer the saved environment review below. Close every repository
setup reply that finishes or stops (including refusal or “Finish later”) with
[Confirm readiness](#confirm-readiness). On a stop, use only the status already
obtained. Never continue setup just to fill in the summary.

Reuse any sign-in completed during installation. Before searching for or
calling tools, check the installed Kaijan server’s authentication state in
this host and profile. Get the server name from the installed plugin’s
`.mcp.json` server keys rather than guessing from its display name.
For a host that registers plugin servers as `plugin:<plugin-name>:<server-key>`,
use the installed `plugin.json` name and that key together. On every list
check, require one exact match for the full registered name and the HTTP
URL in the active `.mcp.json` for the intended service. Never fall back to
a bare key, another namespace or a similar URL.
If the guide or manifest disappears, or its server has no matching row,
refresh the host’s installed plugin list for the same profile and marketplace.
Reopen Setup and `.mcp.json` from the active version and recheck the server
list. Never infer the active server from a repository copy or an old path.
If the active version cannot be verified or the files keep changing, stop
with sign-in unconfirmed and ask the person to retry in a fresh chat.

Use the host’s read-only MCP server list (for example,
`<host-cli> mcp list` filtered to the exact server). Use the host’s own timeout.
For plugin-prefixed entries, filter the native text listing locally.
For bare server keys, use `<host-cli> mcp list --json` in the active profile
where supported.
Filter locally to the exact server name and read only `enabled` and `auth_status`.
Ignore results from a different or uncertain profile.
Never print the full list, other connections, environment values or credentials.
If the profile, service or tool namespace is ambiguous, leave sign-in
unconfirmed. Never try another server to resolve the ambiguity.

- If the enabled plugin-prefixed entry says “Needs authentication”, stop
  before tool discovery. Ask the person to open `/mcp` in this profile,
  select that exact entry and authenticate in the browser. Never approve
  access or change accounts or servers for them. Resume the original
  repository and intended environment in a fresh chat after approval.
  Verify the member through the connection status check below before
  continuing.
- If the enabled bare-key server explicitly says “Not logged in” (`not_logged_in`),
  stop before tool discovery. Give the sign-in action for that server.
  Show the command without running it
  (where supported, `<host-cli> mcp login <server-name>` with the actual
  executable and registered name filled in). Ask the person to approve access
  and repeat the original prompt in a fresh chat. Keep QA on QA.
- Suggest enabling or installing only when the current host explicitly
  reports the intended plugin disabled or uninstalled. A missing server
  row alone is inconclusive.
- Otherwise, including when the list is unavailable, timed out or inconclusive,
  check `kaijan_connection_status` with an empty object for the service,
  member and organization. Use `loki_connection_status` only if the server
  lists just the older name. “Connected” confirms transport only.
  An enabled server or OAuth label alone cannot confirm sign-in.
  Local capabilities cannot confirm cloud setup.

If authorization expired or refresh failed, give the same sign-in action.
Do not retry an access or service error under another name. If discovery
or the status check times out, report the timeout without repeating the
cloud request. Missing tools alone prove neither sign-out nor a missing
connection.

If the connection remains unconfirmed and the list gave no usable result,
check the same server once more with the host’s read-only list above.
Skip this if the profile or server is uncertain. Apply the same sign-in
action above without running it only for an enabled match reporting
“Needs authentication” (plugin-prefixed) or `not_logged_in` (bare key).
Keep the original repository and intended environment on resume.

If sign-in is still unknown, stop without suggesting another fresh chat.
Show how to check the named server in the same profile in Terminal
(where supported, `<host-cli> mcp list` with the actual executable).
Ask only for that server’s status, never the full output. Give the sign-in
action only for the same explicit signed-out state on that enabled server.
If still unclear, leave setup pending and offer [Report feedback](../report-feedback/SKILL.md).

As soon as sign-in is confirmed, even without a test driver, give the
[Sign-in confirmation](#confirm-readiness). After an account or Workspace
change, check the connection again and discard the previous identity.

If the connection is still unverified, stop at sign-in. A working plugin
does not establish that a test driver is online.

If a Run creation or refresh reply was lost,
[recover that request](../plan-tests/SKILL.md#recover-an-interrupted-request) before
checking readiness, changing setup or starting another Run.

## Update the installed test driver

Use the signed-in connection and local shell on this Mac. Keep command
output and IDs private. Never ask for credentials, reinstall, register a new
driver or change a workspace or environment.

1. For Local, explain that the driver needs a matching development build
   and stop. Never substitute a hosted profile. For a hosted service, verify
   that `"$HOME/.local/bin/kaijan-engine"` links to the installer’s
   `"$HOME/.local/share/kaijan-engine-release/kaijan-engine"`. If missing or
   custom, explain which installation you found and stop.
2. Replace `PROFILE` with the verified `qa`, `staging` or `production` on
   every command. Use `KAIJAN_PROFILE=PROFILE "$HOME/.local/bin/kaijan-engine"`
   with `--help` to check the profile and connection origin.
   Read `--version` for the selected release and `status` for the running
   version and mode. Stop on Busy, pending approval, startup, mismatch or
   uncertainty. A nonzero exit alone cannot confirm a stopped driver.
3. For a connected driver, [match the registration](#install-or-resume-on-this-mac)
   from `status --registration` to `kaijan_connection_status` and
   `kaijan_engine_list`. Require the same origin, user and Workspace and
   a unique Online `engineId`. Keep its ID and name. For a known repository,
   read `kaijan_setup_get` with its `repositoryId` and keep the environment
   IDs assigned to that driver for comparison. A stopped driver cannot
   supply a live registration.
4. Run `KAIJAN_PROFILE=PROFILE "$HOME/.local/bin/kaijan-engine" update`.
   If it fails, explain the failure and stop. Recheck `--version` and
   `status` even when the selected release was already current.
5. If the selected version is not running, explain that it needs a start
   or restart. Start or restart only with approval, including existing
   approval that covers this step. Recheck `status` immediately beforehand.
   Leave busy work and pending approvals alone. For an idle Background
   driver use `stop` then `start`.
   If an older updater selected a release without creating the Applications
   entry, the first approved background `start` prepares it for that profile.
   Keep the original registration. If another app occupies the path or the
   signature check fails, stop and report the conflict. Leave the app in place.
   For an idle Foreground driver let the person press Control-C in the
   original Terminal. Confirm it stopped before relaunching with the same
   options. For an already stopped driver, skip `stop`. Start in the previous
   mode only when known and approved. Otherwise report the pending restart.
6. Compare `--version` with the running version in `status`. Once connected, repeat
   `status --registration` and the matching checks from step 3. Confirm
   activation only with matching versions and the original Online ID,
   name, account and Workspace. Report changed assignments or missing
   proof, including an unverified original registration. A name alone
   cannot prove identity. Stop here.

## Check a connected repository

After sign-in and on resume, call `kaijan_setup_get` without arguments.
On return from Insight, use [Resume after Insight](#resume-after-insight)
before giving any connection instructions again.
Keep every GitHub owner/repository or URL the person supplied. Match each
repository separately and report readiness for each one. When asked to link
several repositories to one Environment, use
[Configurations](../configurations/SKILL.md) for the full selection.

Only when no repository was supplied, resolve the current checkout’s GitHub
fetch remote with `git remote get-url origin`.
Extract owner/repository from HTTPS or SSH, dropping a trailing `.git`.
Never display raw remote URLs or credentials. If the target is unclear
(missing remote, conflicting fork and upstream, or short name), ask for
the full name or GitHub URL. Keep the original target on resume.

Match both parts of `fullName` case-insensitively in the current list.
For a unique match, skip connection and use its current `repositoryId`
below. Ask about ambiguous matches. A failed read is not an empty list.

### Connect a missing repository

Use the verified `origin` from this connection’s status and the path
`/repositories` for the absolute Insight link. Never substitute another
instance. If the origin is unavailable, point to **Settings → Repositories**
in this instance. A checkout or saved selection does not prove GitHub access.
Use current authorized GitHub metadata when available. Compare owner IDs
and types with the Workspace’s verified GitHub owner or a connected
repository. Never infer ownership from Workspace names or internal IDs.

- **Different owner.** Explain the mismatch in this Workspace. Skip connection
  instructions here. If returning from Insight, [check the original
  target](#resume-after-insight). Never substitute another repository.
- **Access denied.** Explain that the signed-in member needs GitHub read
  access. Leave setup pending. Never change permissions or installations.
- **Same owner and readable.** Say “This repository is not connected to Kaijan yet. Connect it here, then ask me to continue: {link}”
  Replace {link} with the actual Insight link.
- **Owner or access unknown**, including an empty first selection. Give the
  same link to check whether Insight offers the full name to this member.
  Explain what is unverified. Don’t promise eligibility or diagnose a denial.

Leave selection and confirmation to the member in Insight. Pause before
driver setup. Keep the target, testing goal and completed approvals.

### Resume after Insight

On “continue”, recheck the connection, member and Workspace. If the server,
origin or user ID changed, stop and verify the intended sign-in with the
person. Repeat `kaijan_setup_get` without arguments. Match every requested
full name again. If all match uniquely, [read each connected
repository](#read-the-connected-repository). Resolve ambiguity with the person.
Stop on a failed read or confirmed GitHub denial. Absence alone proves neither
a denial nor a connection elsewhere.

If a requested repository is still absent, name it and the connected Workspace.
Ask the person to compare the account, Workspace and repository selection in
Insight with this connection. End setup here. Don’t repeat the link, discover
memberships or offer Workspace choices. “Continue” is only a request to recheck.

For a different Workspace in Insight, identify the separate `switch-workspace`
command only if this installed plugin has that skill and the server advertises
`kaijan_connection_status` with `includeWorkspaces`. Wait for an explicit request
outside setup. Otherwise explain that this host cannot list Workspaces here.
Resume after the person corrects the connection or selection.

After a verified switch outside setup, keep the full repository names, application, PR and
test objective. Use the fresh `kaijan_setup_get` list from the switch to
rematch **all** names. Never combine lists across Workspaces. For a shared
Environment, resolve the whole selection here before linking. If still missing,
report which names are absent and stop for a selection check in Insight.
Don’t cycle through Workspaces.

Read each matched repository by its new ID below. Recheck driver registration
and linked Environments. Reconfirm prior Workspace-specific choices against current
options. Never reuse approvals or replay pending operations across connections.

### Read the connected repository

Call `kaijan_setup_get` with the matched `repositoryId`. Resume at the first
missing step without repeating completed approvals. For automatic setup, verify this
Mac’s driver below before choosing from `environments`. Even the only
linked environment can belong to another Mac. If the person requested
a specific environment, check that exact environmentId instead.
If it has no driver, read its address with `kaijan_environment_get`, verify
this Mac and [finish the assignment in Insight](#assign-a-driver-in-insight)
for that exact ID. Otherwise use only the requested environment’s assigned
test driver. If it is offline
or its setup is incomplete, [confirm readiness](#confirm-readiness) with
that assignment and stop. Prefer the driver's specific connection or update
instructions to generic offline advice from `engineAction`. Never move a
local address to a different Mac.

## Connect a test driver

Read `kaijan_engine_list` for the signed-in Workspace. A driver on another
Mac cannot run a local application here. Check this Mac even when other
drivers are Online. A failed list is not an empty list.

- If this Mac has no installation for the connected service, offer to
  install and start a test driver here or resume later. No existing
  registration is required to begin installation.
- If installed, check its status as described below. Offer to start a
  stopped driver. Continue a pending approval in its original browser tab.
  Reuse a verified active driver without asking to install or start it again.
- If a driver belongs to another Workspace or its identity is
  uncertain, leave it alone and explain what remains unverified. Never
  substitute another driver for a local application. For an explicit
  manual change, show names and connection status and ask which Mac to use.

Ask before installing or starting unless already requested. Saved Plans,
Executions and screenshots remain available offline.

### Install or resume on this Mac

If the person declines installation or startup, stop there and explain
what remains. Keep completed choices on every interruption.

For browser approval, use the person’s report or an explicit approval result.
Never infer refusal from a closed tab, a nonzero exit or an offline driver.

- If declined or cancelled, stop. Close with “Kaijan is not ready yet.
  Step 3 (test driver registration) didn’t finish because the browser
  request wasn’t approved. When you’re ready, ask ‘Set up Kaijan for this repository’
  again and approve the request in your browser.”
- If pending, ask the person to finish the existing request from the
  original Terminal or the existing browser tab. If it expired, say so and ask them to repeat the
  setup prompt for a fresh request. If unclear, check status again before
  suggesting a retry.

On resume, check the selected Mac and service profile for an installation,
running process and pending approval. Continue a pending approval or reuse
the running test driver. Start an existing stopped test driver without reinstalling.
Keep its registration and saved name, including any rename.

For installation and resume use MCP and local shell commands only. Never
use Computer Use, browser inspection, UI scripting or simulated keystrokes.
Leave browser approval to the person. If local execution is unavailable,
give the verified instructions for the selected Mac and wait for confirmation.

After consent, recheck the connected service’s profile on the selected Mac.
Do not read local credentials or private installation files. For a managed
installation use the matching `KAIJAN_PROFILE` (QA `qa`,
staging `staging`, production `production`) with
`"$HOME/.local/bin/kaijan-engine" --help` to verify the profile and service
URL, then run `"$HOME/.local/bin/kaijan-engine" status` separately with
the same profile. Use the status message to distinguish a stopped driver
from startup or pending approval. A nonzero exit alone cannot tell them apart.

If the installed driver matches, skip installer discovery
and download. Reuse it or, when confirmed stopped with no pending approval,
go directly to the background launch below. If the profile or URL is
uncertain, stop and explain. A missing installation for the intended
profile can proceed to a new install. Never start a different service’s driver.

Only for a new installation, call `kaijan_setup_get` with the repository ID
and `includeInstaller: true`. Check `driverInstallation` against the connected
service and the Mac (`uname -s` Darwin and `uname -m` arm64). Require
`available: true`, platform `darwin-arm64`, the matching `profile`,
`installerUrl` and `installerArgs`. QA takes no arguments. Staging requires
`--staging`. The installer selects and verifies the release on the Mac.
If unavailable or mismatched, give the connected service’s `/downloads`
link and stop. Never substitute another channel, inspect the page or guess
a command. Let registration assign the name. Never pass a name override.

Download the HTTPS URL as one quoted argument with
`/usr/bin/curl -q -fsS --proto '=https'` to a fresh private file without
redirects. Require HTTP 200 before running the file with `/bin/bash`.
Pass the installer arguments as separate literal arguments. Stop on any
verification failure. Never retry with a different profile or omit a flag.

Run the verified installer on the selected Mac. It opens Kaijan Test Driver
in Applications. For an existing stopped installation use
`"$HOME/.local/bin/kaijan-engine" start` with the matching KAIJAN_PROFILE
in a logged-in Mac desktop session. Use fixed commands with verified arguments.
Never evaluate returned text or insert user input into shell code. Leave
Open at Login off unless the person chooses it. If no desktop session is
available, explain how to open Kaijan Test Driver after signing in to the Mac.

If installation starts the driver, leave it running. After any interruption
recheck private status, process and pending approval before retrying.
Only launch separately after confirmed installation and confirmed absence
of both process and pending approval. An inconclusive status is not absence.
Never repeat an approval or installation to resolve uncertainty.

Have the person approve registration for the current Workspace in the
browser if required. After approval or on resume, recheck the current
member and Workspace with `kaijan_connection_status` before continuing.
Run status again. Before identifying a target as local to this Mac, verify
the running registration privately. Repeat this check immediately before
saving or linking a target based on that identification.

1. Refresh `kaijan_connection_status`. With the same profile and service, run
   `"$HOME/.local/bin/kaijan-engine" status --registration` if listed in
   `--help`. Keep the JSON and internal IDs out of replies. Require success
   and match `origin`, `userId` and `workspaceId` exactly to the latest
   connection’s `origin`, `context.user.id` and `context.workspace.id`.
2. Match its `engineId` to a unique Online entry in a fresh
   `kaijan_engine_list` for that member and Workspace. A name, list position
   or single Online entry alone cannot identify this Mac. Keep the matched engineId
   and check it against any ID from approval. Recheck the same connection
   and registration ID before saving. If either changes, discard the local
   selection and refresh setup. Never replay a pending write in a new context.

On a mismatch, stop automatic local selection and saving.
If the Workspace differs, explain that the plugin and test driver connect
separately. This Mac needs separate browser approval for the current
Workspace. Leave both connections intact. Only on an explicit request
outside setup, use `kaijan-engine workspace switch` with the same profile
and let the person choose and approve the destination in the browser.
Never infer it from a shared name. For a different account or service,
ask the person to check the sign-in and profile on this Mac.
For missing, stale or offline results, leave this Mac unverified. Check
ordinary status and finish any pending approval. Never fall back to labels
or another Mac.

If the command, running driver or service lacks this check, keep the
existing driver and sign-in. Only automatic identification of this Mac
is unavailable. The person can still name a saved Environment or choose
a driver in **Settings → Environments**. Use that explicit selection
with its assigned driver without claiming it runs on this Mac. For
automatic setup, check for a compatible update on the same service.
Restart an older driver only when idle and with consent.

Report this Mac Online only on a verified match. Use the returned name
and point to **Settings → Environments → Test drivers** for renaming.
The person can close Terminal and the chat. Use Quit Test Driver in the menu to stop it. Leave decisions about interrupting a Run to the person.

## Choose a browser Environment

### Set up the application after driver approval

For first setup or resume, continue automatically as soon as the intended
driver is Online. Say “I’ll check the running application on this Mac and
save its environment in Kaijan. You can review it there.” Do not ask for a
name, URL confirmation or a second save approval. Honor a request to stop
after registration. A status check alone never creates an environment.

1. Recheck `kaijan_connection_status` and `kaijan_setup_get` for this repository.
   Use the connected context’s user.id and workspace.id for the expected IDs.
   On resume, resolve any interrupted save first using
   the original request ID and [recovery instructions](#resume-an-interrupted-save).
   Recent saves can include other Macs. Never infer the request from recency alone.
   Stop if a requested or recovered ID, revision, driver or target disagrees
   with the original setup. Preserve existing links even if offline.
   Match this Mac’s verified engineId in `environments` and check the target
   with `kaijan_environment_get`. Stop if a requested or recovered target changed.
   For automatic discovery, exclude other application addresses. If several
   match, ask which to use by E
   number. For a confirmed match keep its environmentId and skip to step 4.
2. If no assigned link matches this Mac and application, use the supplied
   running application or identify one browser app from the current repository’s active development
   server or verified preview. Check the checkout and running process on
   this Mac. Check a known app URL with a read-only request without cookies
   or authorization and without following redirects to another origin.
   Never send local files or secrets. A documented port or repository homepage
   is insufficient. Use only an unambiguous HTTP(S) address without credentials,
   tokens, query or fragment. Do not start services or scan ports. If the
   target is uncertain or not responding, stop before saving. Link to Get started on
   the verified Kaijan origin. Resume when the app is running. Never invent a URL.
   Before saving, check linked environments with a null `engineId` using
   `kaijan_environment_get`. Compare the full normalized application URL,
   including the path. If any match, [finish the assignment in Insight](#assign-a-driver-in-insight)
   and stop before step 3. Stop if a saved target cannot be checked.
3. Generate the name from the repository short name, a hyphen and the first
   hostname label. Use “local” for localhost, .localhost, 127/8 and [::1].
   Send this base with `automaticName` set to true. Kaijan adds the first
   available suffix (-2, -3 and so on) for this member at save time.
   Repeat the [registration check](#connect-a-test-driver) immediately before saving.
   Call `kaijan_setup_environment` with expectedUserId, expectedWorkspaceId,
   repositoryId, a fresh UUID requestId and choice containing action `save`,
   driverId (the verified engineId), name and target.initialURL. This links
   the repository and requests the driver’s address check. Send no test
   account data. Keep the returned environmentId. If the first reply returns
   `choices` instead, [offer the matches](#choose-a-matching-environment)
   immediately in this conversation. Do not repeat the save.
   If Core replies “Assign a test driver to a saved environment.” refresh
   the repository and target reads. For matching unassigned links,
   [finish the assignment in Insight](#assign-a-driver-in-insight). Otherwise stop.
4. Call `kaijan_setup_get` with repositoryId, environmentId and engineId.
   Verify the saved ID is linked to this repository in the same Workspace
   and assigned to the verified driver. Check the original address and
   selected revision against `kaijan_environment_get`. Stop on any
   mismatch or driver error. Report the repository, driver, E number (environmentNumber),
   saved environment name and address. Use the returned name, including any suffix. Keep private
   addresses out of shared messages.
   Include the [address check](#report-the-address-check) in the closing reply.
5. Open the returned `environmentUrl` in the user’s browser and include a
   **Review environment** link to it. Use only the exact /environments link
   on the verified Kaijan service origin. Do not put login details in a URL.
   If opening is unavailable, give
   the link without claiming it opened. If the service lacks a link, direct
   the person to Settings → Environments → Edit for the saved name. Never
   recreate the environment to obtain a link. Leave the page with the user.
   Say “If your application needs sign-in, enter a test username and password
   under Test account for the application in Kaijan, then save.” Explain that
   organization members can see the username. Passwords are masked and tests
   cannot use the saved password yet. Never request, inspect or fill these
   values in chat, tools, shared Variables or on the test driver.
   Include this review action in [Confirm readiness](#confirm-readiness).

### Assign a driver in Insight

Show the saved name and E number when available. If several unassigned
environments match, list them and ask which to use. Keep the chosen
environmentId and address. Ask the person to open **Insight → Settings →
Environments**, edit that environment, choose this Mac’s verified test
driver and save. Stop here. Never assign a driver in chat, create a copy,
switch Macs or report readiness while waiting.

After the edit, verify this Mac again in the original account and Workspace.
Repeat step 4 with the same environmentId and repository. Use the new
revision from `kaijan_setup_get` and confirm it with `kaijan_environment_get`.
Stop if the link, address or driver differs. Continue to step 5 only after
these checks pass.

### Explicit address changes after setup

Confirm the application address in this conversation unless already
confirmed. Reuse the linked Environment matching both address and driver by ID. If several match,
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
setup read when the person supplies the URL. Keep all test account entry in Kaijan as described above.

Check `recentEnvironmentSaves` on the repository setup read before any new
save on resume. Reuse a confirmed result.
If the request is unclear or the result changed, follow
[recovery instructions](#resume-an-interrupted-save). A missing receipt does
not prove failure. Keep Environment requests separate from Run requests.

## Explain how to start a test from GitHub

When the member asks how to test from GitHub, keep their repository, open PR
and any explicit Environment choice. Give instructions only. Never post the
comment, start a Run or change saved choices. The member posts one plain
command on its own line in a new conversation comment on the open GitHub PR.

Use the verified active Kaijan service origin. Show only its command.

- `https://loki-app.qa.katalon.com` → `@kaijan-qa test this`
- `https://kaijan-app.staging.katalon.com` → `@kaijan-staging test this`
- `https://kaijan.ai` → `@kaijan test this`

Before the first test, the repository’s unfiltered PR list in Insight shows the
command under “No pull request has been tested yet.” An untested PR may show
**Other ways to start** → **Comment on the pull request**. With saved results
or no PR listed, use the verified mapping above. If the origin is unknown,
local or unlisted, or the displayed command conflicts, stop and explain that
the receiver is unverified. Never guess a mention or default to production.

Check the member’s linked browser Environments for this repository in the
current Workspace. Count offline drivers too. Remind them to run the PR
changes at the chosen address and have its test driver online.

- None · Explain that the plain command only offers setup. The member needs
  to link a browser Environment first, then post a new comment.
- One · The plain command uses that Environment.
- Several · The plain command waits for the commenter to **Choose in Kaijan
  Insight**, even if only one driver is online. The choice is for this request.

For an explicit choice, verify the link and add `on E2` after `test this`,
replacing E2 with the actual Environment number. For example, on QA with E2
selected, show `@kaijan-qa test this on E2`. If the link or number is uncertain,
check **Settings → Environments** first. Never substitute another target or
drop the selection.

## Review explicit changes after setup

Only for explicit changes after setup, before saving, summarize
the repository, test driver and application URL. Identify what will change.
The test driver belongs to the environment. To change it, edit the
environment in Insight. Repository links determine which requests can use it.

Ask “Save these changes?” with “Save changes”, “Edit choices” and
“Cancel”. Use one confirmation for the proposed
changes. Honor explicit instructions already given and keep one-time
choices separate. If the person pauses, resume from a fresh setup read.

To save a name and HTTP(S) address without test account credentials, use `kaijan_setup_environment` with
expectedUserId, expectedWorkspaceId, repositoryId, a fresh requestId
and a `choice` containing `action` set to `save`, `driverId`, `name` and `target.initialURL`.
For an explicit name, set `automaticName` to false. Reuse the returned Environment.
If given choices, ask which to select or
link. Keep the same member, Organization and repository. Use a fresh request
ID and a `choice` with the confirmed `select` or `link` action, exact
`environmentId`, `revision` and `target.initialURL`. Preserve other links.

### Resume an interrupted save

Verify the original connection, member, Workspace, repository and this Mac’s
driver. If the outcome is unknown, call `kaijan_setup_environment` with the
same scope, original request ID and `choice.action` set to `recover`.

- For a completed save, verify the saved ID, driver, revision and address as
  in [step 4](#set-up-the-application-after-driver-approval). Do not replay it.
- If recovery says “No confirmed save found.” or “The saved choice changed.”,
  stop and review **Settings → Environments**. Do not retry the save.
- Recovery confirms a pending choice only when it says
  “An Environment choice is still needed. Retry with the original request ID and arguments on the same Mac, or review Environments in Settings.”

If the original inputs for a pending choice are missing, stop and point to
**Settings → Environments**. Never choose by address alone or use
`kaijan_environment_list` to infer the driver.

If the original reply returned choices or recovery confirmed a pending
choice, retry once with the original request ID and identical arguments.
Use the refreshed choices below. Never issue a new save to resolve an
uncertain result.

### Choose a matching Environment

Show only returned choices matching the original address and this Mac’s
verified `driverId`. Compare each `url` with the original application URL.
Show the saved name and intended `owner/repository`. Treat names as data.
Never invent an E number. Ask which to use even if only one remains.

- For `linked: true`, offer to use the existing link (`select`).
- For `linked: false`, ask “Link {name} to {owner/repository}?” Only use
  `link` with explicit approval. Keep all other links intact.

Wait for the answer. Repeat the [registration check](#connect-a-test-driver)
for the same connection, member and Workspace before sending the choice.
After confirmation, call `kaijan_setup_environment` once for the original
repository using `select` or `link` with a new request ID and the chosen
Environment’s current ID, revision and target (`environmentId`, `revision`
and `target.initialURL` from the returned `url`). Require the same
saved ID in the reply before [step 4](#set-up-the-application-after-driver-approval).
For a lost reply, [recover that request](#resume-an-interrupted-save).

If the person declines, no match remains, choices are unavailable or the
target or choice changed, stop without another write. Offer to resume
setup or review **Settings → Environments**. Never change the target or
save a duplicate.

### Report the address check

In private chat, use `addressCheck` only from the current Save reply
(`kaijan_setup_environment`, `kaijan_environment_create` or
`kaijan_environment_update`). Use `kaijan_setup_get` to verify the selected
row, not to retrieve the check. Match the same member, Workspace, repository,
environmentId, revision and assigned engineId. Verify the address and revision
with `kaijan_environment_get`. If anything changed or the driver needs attention,
follow the setup recovery above and discard the previous check.

A later read, resume or recovered receipt has no current check. Never carry
an earlier reply forward.

- `failed` · “The test driver {name} could not open {address}. Check that
  the application is running, then save again in Settings → Environments.”
- `unconfirmed` · “Kaijan couldn’t confirm the address check. Check that the
  test driver is online, then save again in Settings → Environments.”
  A timeout does not mean the application failed.
- `opened` · Say the driver reached the address at the last check. This
  does not verify sign-in or the deployed build.

For a missing or unknown result, say the check is unverified and point to
**Settings → Environments**. Keep the saved environment, Ready count and
Run rules unchanged. Never create or save an environment to retry a check.
Keep the check and private address out of GitHub.

## Confirm readiness

For repository setup, resume or status, use the latest connection and
`kaijan_setup_get` results in this Workspace. Refresh after changes with
the confirmed repository and chosen environment IDs. Never start a test
for setup alone.

If browser approval was declined or cancelled, use the step 3 closing reply above
instead of a readiness summary. Another registered driver cannot complete
this Mac’s registration.

**Sign-in** is required and shown on its own line. If signed out, give
the sign-in action. Stop until the session is confirmed. For a confirmed
session, say “Signed in to Kaijan as {githubLogin}.” Use only `githubLogin`
from the latest successful connection check for this account and Workspace.
If absent, say “Signed in to Kaijan.” Never substitute an organization,
driver owner, local Git account or earlier login.

Count only the three setup steps below. Show **Set up Kaijan · {n} of 3 ready**
or **Kaijan is ready · 3 of 3** when all three are confirmed. Give each step
its state (Ready, Missing or unconfirmed) and the sentence below. Count
setup for the repository. Report this Mac, any requested environment and
Run readiness separately.

- **Repository** · Kaijan reads its pull requests to decide what to test.
  Show the actual owner/repository. Count only a confirmed connected match.
- **Test driver** · The Kaijan program on a Mac that tests your application in a browser.
  Count once if any `engines` entry in `kaijan_setup_get` has
  `setupState: "ready"`. An eligible driver with `online: false` counts
  as **Ready · Offline**. Explain how to reconnect it before testing.
- **Environment** · The address of the application to test, the test driver that tests it there, and the test account if the application needs one.
  Count once if any browser environment in this repository’s `environments`
  has an `engineId` matching a ready driver in the same reply. For automatic
  setup verify the selected driver belongs to this Mac. A saved but unlinked
  environment needs **Edit repositories**. A missing assignment needs a
  test driver. Show the verified saved name and address privately and
  retain **Review environment** as described above.
  For a verified selection, [report the address check](#report-the-address-check)
  separately, including on resume or status requests.

Keep the saved link even when its driver is not ready. A ready driver with
no link here counts only for the driver step. Give connection status and
recovery advice for the exact assigned driver or this Mac’s verified driver.
Use its name when known. Never switch targets or infer this Mac from a list.

- `connect` · Approval succeeded. Ask the person to start the driver on
  its Mac if needed and leave it running until it connects.
- `update` · Explain that the driver needs an update and restart on its Mac.
- `unavailable` · Point to **Settings → Environments → Test drivers** to
  check the driver. Do not guess the cause.

None of these states counts as ready. If an older reply omits `setupState`,
mark any step that depends on that evidence unconfirmed. Registration,
`online` and the top-level `ready` cannot prove driver setup. Recheck the
same repository after recovery.

Under the items say “Kaijan tests the application that is running at the environment's address. Deploy the pull request's code there before you ask for a test.”

If a read failed or setup stopped early, mark unchecked items unconfirmed. Never say
they're absent. Count only verified items. Explain the next unresolved action
using `engineAction` or `environmentAction` when no more specific recovery
applies. Saved setup doesn't prove
the driver is Online, the address works or the application accepts sign-in.

Link **Get started** on the verified Insight origin at
`/onboarding?repository=<URL-encoded full owner/repository>`, or use
`/onboarding` without a known repository. If the origin is unknown, point
to **Settings → Get started**. After sign-in, check the same full name.

If a setup tool is unavailable, name it and check the connected service
and organization. Use **Settings → Environments → Test drivers** to check
registration or **Repositories** to check access. Resume with a fresh setup read when
the tool is available.

For GitHub instructions, [explain the command](#explain-how-to-start-a-test-from-github) and stop.
For a one-time selection, check `kaijan_setup_get` again with the repository
ID and the explicitly chosen environment ID. Report this Run’s readiness separately.
If the person asked for planning, hand the ready choices to
[Plan tests](../plan-tests/SKILL.md) with the original objective and the
one-time choices. For repository-free work use
[Configurations](../configurations/SKILL.md) and the selected test driver.
For a full Run, carry the objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
