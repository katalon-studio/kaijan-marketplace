---
name: run-test
description: Run selected tests from a saved Kaijan Plan in a browser or macOS desktop app. Read the result, reopen its report, or stop the same Run.
---

# Run saved Plan tests

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and the [Runner contract](../../references/RUNNER.md). A full caller request
can already authorize the selected target and actions. Save the Plan with
[test-request](../test-request/SKILL.md), including when the person supplies a
complete scenario in chat. A plan-only request
does not authorize execution.

<!-- codex-only -->

After Core admits the selected Run, pass its returned Run ID to the installed `kaijan_client_work` tool in this chat. Retry a handoff with that same ID.

For a Plan saved by Core, start the selected Run on the same server. When
Core advertises the Run start fields `planId`, `testIds`, and `environmentId`,
pass the saved Plan ID, the authorized tests from that Plan, and the selected
Test Environment. Put the person's current Run instructions and limits in
`runInstructions` when the tool advertises that field. If the tool cannot
carry directions required for the Run, explain the limitation and leave the
Run unstarted. Read the returned `runId` with `kaijan_run_get`.
Use `kaijan_ui_show_report` with that Run ID to open the result. Each Start
creates a new Run. If the reply is interrupted, use the original Run ID
from the tool history when available. If the ID is missing and Core advertises
`kaijan_run_list`, list the organization’s Runs for the original `planId`. To recover
an interrupted Start, consider only entries marked `startedInThisChat`. Open a
clearly matching Run with `kaijan_run_get`. If several Runs could match, show
their saved time, Environment and selected tests so the person can choose. When
the lookup is unavailable, empty or ambiguous, report the uncertain Start.
Repeating Start can execute the tests again.

On a server advertising the earlier Run start fields, follow its schema.
When it returns a `sessionId`, use Core's `kaijan_session_get` in the
original chat for status and outcome. Open the returned `reportId` with
[report review](../review-report/SKILL.md). Use the controls advertised
by the server that owns that Run.

<!-- end-codex-only -->

When the person requests one saved test, compare the requested action and
outcome with the saved test steps and expected results. Send only the matching
test's ID. If no single test clearly matches, ask which one to run before
dispatch.

## Run the selected checks

The following steps apply to Plans saved by Local Kaijan.

<!-- codex-only -->

In Codex, use a write-capable session with workspace write or Full Access for
execution. Have the user handle any approval requested by Codex. Keep
application actions within the user's task. If the host refuses dispatch,
tell the user which permission or approval blocked the Run and keep the saved Plan.
<!-- end-codex-only -->

Check readiness for the selected action with `kaijan_capabilities_list`.
Follow the installed Setup [AI access guide](../setup/references/provider-setup.md)
for the responding package when starting AI work. Managed AI uses the Kaijan
grant and an explicit direct-development build uses its local provider setup.
Target application login is separate. Saved-result reads and Stop use the
available Local tools without a new AI request.

Save an ordinary value through `kaijan_test_environment_manage` only if the person asks to
save it.

When the person chooses to save an app login from a local file, use the
[Configuration save command](../../references/private-parameters.md#save-an-app-login-to-test-environment-config)
before saving the Plan.

Keep raw secrets out of chat and tool arguments. Use the app login selected
when saving the Plan. Choosing a login does not authorize execution.

<!-- codex-only -->

Codex uses an isolated browser by default. Personal Chrome is available on
macOS with the Local or QA Kaijan profile and its matching enabled extension.
When the person asks about using personal Chrome, check
`kaijan_capabilities_list` and read `personalChromeSupported`. A false value
means personal Chrome is unavailable in the current setup. If they want to
start a Run, ask whether to use the isolated browser. A true value means the
current setup supports personal Chrome. The extension and tab are checked when
the Run starts. If the field is absent, support is unverified.

When personal Chrome is available and the person requests it, use
`chrome-new-tab` for their signed-in Chrome at the saved URL or
`chrome-shared-tab` for the current contents of a tab they already have open.
Use the person's request in Codex to authorize this Run. The enabled Kaijan
extension connects automatically. Skip instructions to choose or approve a tab
in the extension. Screenshots from personal Chrome can include visible signed-in
content. A sign-in requirement alone keeps the isolated default. Keep the same
browser choice when recovering the original Run. If the Chrome connection is
unavailable, ask whether to use the isolated browser before starting a different
Run.
<!-- end-codex-only -->

Use `kaijan_run_start` for the normal combined run, assessment and report.
Supply the exact `planId` returned by Plan, the selected `testIds`, and a
fresh UUID as `requestKey`. Kaijan loads the
target, test data and private configuration references from the saved Plan.
Put the person's current Run instructions and limits in `runInstructions`.
If the person changes the target or test data, save a Plan using those inputs
before running it. For an interrupted request, reuse the same key.

Keep requested in-app cleanup in the Plan's test steps. App sign-out requires an
explicit request. Runner records cleanup of its own browser. The host owns
cleanup of test processes it started and revocation of a temporary private
login binding when the task no longer needs it. Verify that cleanup separately
from the test outcome.

## Restart after an app login change

When a Run needs a new or replacement app login, guide the person to
save it with the [Configuration command](../../references/private-parameters.md#save-an-app-login-to-test-environment-config).
If the person requests a restart, stop a Run that is still waiting and read
the original result to see what already happened. When the intended checks
are safe to repeat, prepare a fresh Plan for that scope with the updated
Configuration and start a new Run. Keep the original Run and report. The
earlier saved Plan retains its original login reference.

## Read or stop the original test

For a Local Run, use `kaijan_run_get` to read the same Run until it finishes or needs an
answer. Use `kaijan_run_stop` to stop that Run. Open its saved report with
[report review](../review-report/SKILL.md) using the final `report.reportId`.

When `nextAction` asks for input, inspect the browser's retained clarification.
Only a live clarification can resume. Use `kaijan_run_answer` with the
original run and clarification IDs, one answer key and the available authorized
context.

For an app login that needs to be saved or changed, follow
[Restart after an app login change](#restart-after-an-app-login-change).

Match known questions when possible; partial answers and extra JSON
context remain usable. Use available authorized context and suitable generated
test data to answer. Mark sensitive supplied values with `sensitiveQuestionIds`.
A missing answer does not require discarding other context or stopping
independent work. See the [clarification contract](../../references/RUNNER.md#browser-clarification-and-recovery-contract-2334)
for delivery and readback.

For a Local Start that accepted `requestKey`, recover a lost reply with the
same key and full original input. A new execution uses a fresh key only after admitted work is settled, effects are known and the
caller scope still authorizes it. For a blocked sign-in redirect, use the
retained blocked host and actions. If the saved target needs an updated
sign-in setting, save a Plan with that setting before starting another Run.
For `runner_worker_launch_failed` with `not-executed`, retain the failed receipt,
reconnect and verify the responding package before starting a new authorized
run. Do not replay unknown actions or effects. Stop requires original readback
for the actual cancellation, partial evidence and cleanup.

Keep execution status, actual results, assessment and cleanup distinct.
Runner saves a judgment for each selected test. Use ordered full-result
reads when more evidence is needed. For customer wording, follow
[Present assessed results](../../references/assessed-result-language.md).
Use [the saved browser trace](../review-report/SKILL.md#view-a-saved-browser-trace)
to inspect an existing recording.

## macOS desktop tests

<!-- codex-only -->

In Codex, save the app’s bundle ID as `target.app` in Test Environment and pass its ID to Plan.
<!-- end-codex-only -->

Select the Mac app when saving the Plan. If the caller supplies a `.app` path
or needs first-time setup,
use the [macOS setup guide](references/macos-appium-setup.md).
Permit app launch in the Plan only when authorized. Desktop requires
configured full Xcode, UI Automation and
Accessibility permissions, an unlocked GUI and the app on the main display.
Appium/Mac2 are packaged. The app keeps its state and stays open after the run.
Browser clarification and Playwright trace do not apply to desktop.

## Saved terminal observations

Runner saves observations and judgments with the Run. Older terminal
verification keeps its original attribution when reopened.
