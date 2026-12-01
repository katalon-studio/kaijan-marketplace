---
name: plan-tests
description: Propose practical tests for the caller's task and available application, source or change context. Use for test planning, including planning with risk review. Planning stays separate from execution.
---

# Propose tests from current work

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and check the tools available in the current chat. Plan observable checks
and expected results for the person's task.

<!-- codex-only -->

If the reply to `kaijan_plan_update` was lost before the chat received the updated Plan, tell the person their requested update is unconfirmed. You may use
`kaijan_plan_get` with the known `planId` to show the latest saved Plan as
context. It can show an earlier attempt or a later refresh. Never infer an
attempt ID or automatically repeat Update. If the person explicitly requests
another refresh, treat it as a new update even when the changes are identical.

When the person identifies a saved
Plan, start with Get on its `planId`. Include the saved `attemptId` when
opening a particular attempt. To reopen Tests
from an Environment-filtered Plan list, use the attempt ID from that row
when available.

Use `kaijan_task_run_create` for each new testing request.
Supply the objective, Environment and selected Test Data. Include the person’s
action limits in `taskInstructions` so they apply to exploration and to any
later authorized Test phase for this Run.
Identify the PR for PR work. For a standalone follow-up, pass the existing
`taskId`. Omit both for unrelated standalone work. Keep the same request UUID
and arguments to recover a delivery retry. Keep the returned Task, Run, Plan
and attempt IDs. Use `kaijan_task_history_get` for that Task's Runs and
`kaijan_plan_get` with the exact attempt for its planned Tests.

Select the saved Environment with `kaijan_environment_list`. Use the Engine’s Test Data commands in the configurations skill when the person selects a local data set.

Reuse saved Tests when the objective, source revision, prepared Environment,
Test Data and action limits still fit the request. Use the saved report or
source to verify the revision when needed. To refresh preparation within the same Run, call `kaijan_task_run_refresh` with its `runId` and latest `attemptId`. Use the same arguments to recover an interrupted refresh. Omit `testDataId` to retain the Task’s selection, supply a selected ID
to replace it, or supply null to clear it. Follow the returned attempt to
completion and keep its ID for Run. A deliberate follow-up starts a new Run.

When the person requests a revision of a specific saved Plan, call `kaijan_plan_update` on the same ID with only the changed
fields in `changes`. Use `objective` for the current objective and limits
and `testDataId` for a changed data selection.

After a successful Create or Update, follow its returned `planId` with
`kaijan_plan_get`. If the reply includes an `attemptId`, pass it on every
Get for that attempt. When it completes, use the Tests and report from that read.

Updates keep the previous selection when `changes.testDataId` is omitted.
If the assigned Engine cannot find that data, ask which locally available
data set to use, or whether to continue without one. For a Plan Update, update the same Plan
with the chosen ID or clear it with `changes.testDataId: null`.
The Test phase uses the data retained with its Plan attempt.

Give the person the saved tests or the progress message. If Core returns
`plan.reportId`, use it with `kaijan_report_show` to show the saved Plan.
For a planning-only request, finish here. For a full Task, continue to Run
with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.

<!-- end-codex-only -->

Use `kaijan_test_inputs_read` to find and reuse the application under
test, its Test Environment and its Test Data.
Use a suitable existing record when available. Save the browser URL or Mac
app bundle identifier and app account in Test Environment. Save the test
values as the caller supplied them in Test Data. Ask which saved record to use
when the caller's selection is unclear and the choice matters.

For a site that requires sign-in, check the selected environment for the
approved account before calling Plan. Guide the person to
[save the login locally](../../references/private-parameters.md#save-an-app-login-to-test-environment-config)
if it is missing or needs an update. For a supplied `.app` path or first-time
desktop setup, use the [macOS setup guide](../run-test/references/macos-appium-setup.md).

For a chat-only task, pass the person's request as `testObjective`
with the saved `testEnvironmentId` and `testDataId` when needed. Include a
`requestKey` only when the Plan tool advertises that input. Kaijan uses the
saved target, account and data in Plan and Run. After Setup, use its saved
`application.workItem` as the objective and its resolved target to find or save
the environment for the selected AUT.

When the person selects an issue or pull request as the basis for testing,
read it through the host's authorized source access. Call Plan with `input`
in place of `testObjective`. Use the original `title`, `body` and `url`
for a single source. For more than one source, use the original work item and
the separate attributed `sources` in the advertised `pr-context-plan/3`
format. Keep the person's request and application details intact. Pass
authorized `repositories` or the original frozen `change` when needed so
Kaijan can prepare related work and risk inside Plan. If a source is
unavailable, keep its expectations unresolved.

When the person asks to test selected local code changes, use the attributed
`pr-context-plan/3` input. Keep the person's original request as the work item.
Include the actual diff of the selected changes as an `implementation` source
with its source location and captured revision. Use the separately supplied
frozen `change` for change review. Keep the saved target and the caller's action
limits with the request.

Tell the person Explorer's time limit before starting exploration. It defaults
to five minutes. Use `explorerTimeLimitMs` to allow more time when the task
needs it.
For work based on an already saved planning packet, pass its `contextId`.
Use the returned `planId` when the person authorizes a Run.

When the person selects the configured application's shared Main model, use
`sourceModel: {application: true}`. Core supplies one combined context for its
selected repositories. New planning reads the current model once. To continue
saved work, use the context recorded in that Plan. A fresh read returns the
current model even when the request includes an older `modelRef`.
Keep local changes and browser observations separately attributed. A source
model provides optional inferred context. Browser-only testing remains available.

Include steps and preconditions when the available information supports them.
Keep missing details open. A task in chat is enough to plan.

## Planning inputs

Use the advertised input fields and preserve the caller's original request.
Keep only caller-supplied testing directions in `taskInstructions`. These
include the app actions, expectations, permissions and restrictions. Handle
requests to assess, save or reopen a Kaijan report through the owning tools.
If the task tests the application's own report, save or export feature, keep
those actions and expectations in the testing directions. Kaijan retains these
directions with the Plan and carries them into Run. Preserve supplied source
documents unchanged. Keep proposed checks and assumptions separate from the
caller's requirements.

- For a single work item, supply its original `title` and `body` in `input`.
  Include a real source `url` or existing source-file URI and pointer when
  known, and original revision, author and capture claims when supplied. Omit
  absent fields. An application target is context, separate from the work
  item's source URI. For multiple sources, use the complete `pr-context-plan/3`
  packet and its separate `sources` items. A simple input with `sources` or
  `version` is interpreted as a versioned packet.
- If the caller requests additional host analysis, attribute it in
  `agentInstructions`. For ordinary testing the original task, target and
  sources suffice. Explorer discovers routes and Planner chooses scenarios.
- Use `change` for the actual frozen change, including source identity, coverage
  and files. See the [change input contract](../../references/LOCAL-CHANGE-INPUT.md)
  for Git patches and provided snapshots. Planner uses the change as
  implementation context. Kaijan resolves missing explicit in-scope GitHub links
  during planning. Include any
  relevant source already available. For authorized related-work discovery,
  supply `repositories` as `owner/repository` identifiers, with the original
  work item's repository first when known. Keep full issue or pull request URLs
  in their original source records.
- Reuse an exact saved risk answer with
  `riskAnswers: [{family, answerId, resultSha256?}]` (family `changeRisk` or
  `riskFinder`). Use `procedures` for relevant past steps, either
  `{title, steps, uri?, revision?}` or `{runId, resultSha256?}` for a saved
  Run in this conversation. These steps are historical context. Keep any
  unavailable history as a coverage gap.
- A retained `contextId` can supply `nativeInputs.testPlanning` with the
  supported input and optional arguments. If the record is incompatible, use
  the original supported input when available. A raw report is retained evidence,
  not a planning packet.

After Setup, read relevant source at its saved revision. Keep code and task
context in separate attributed sources when needed. Use a Context Intake ID
for Plan's `contextId`. Setup IDs and `application.contextId` identify saved
application context.

A known pre-dispatch context-input refusal asks for corrected arguments.
Reuse the saved task. Follow
[completed-answer reading](../../references/RESULT-READING.md) for cancellation
and result paging. On servers whose Plan tool accepts `requestKey`, recover
a lost reply using the key supplied in the original call and identical arguments. An offered `new_analysis_if_needed` is a separate
read-only attempt that requires caller scope for new analysis. Preserve the
original result or uncertainty.
