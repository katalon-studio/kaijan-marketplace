---
name: plan-tests
description: Propose practical tests for the caller's task and available application, source or change context. Use for test planning, including planning with risk review. Planning stays separate from execution.
---

# Propose tests from current work

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and check the tools available in the current chat. Plan observable checks
and expected results for the person's task.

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
Supply the objective and selected Environment. Include the person’s
action limits in `taskInstructions` so they apply to exploration and to any
later authorized Test phase for this Run.
Identify the PR for PR work. For a standalone follow-up, pass the existing
`taskId`. Omit both for unrelated standalone work. Keep the same request UUID
and arguments in the original chat to recover a delivery retry. Keep the returned Task, Run, Plan
and attempt IDs. Use `kaijan_task_history_get` for that Task's Runs and
`kaijan_plan_get` with the exact attempt for its planned Tests.

Select the saved Environment with `kaijan_environment_list`.

Reuse saved Tests when the objective, source revision, prepared Environment
and action limits still fit the request. Use the saved report or
source to verify the revision when needed. To refresh preparation within the same Run, call `kaijan_task_run_refresh` with its `runId` and latest `attemptId`. Use the same arguments to recover an interrupted refresh. Follow the returned attempt to
completion and keep its ID for Run. A deliberate follow-up starts a new Run.

When the person requests a revision of a specific saved Plan, call `kaijan_plan_update` on the same ID with only the changed
fields in `changes`. Use `objective` for a revised objective.

After a successful Create or Update, follow its returned `planId` with
`kaijan_plan_get`. If the reply includes an `attemptId`, pass it on every
Get for that attempt. When it completes, use the Tests and report from that read.

The Test phase uses the data retained with its Plan attempt.

Give the person the saved tests or the progress message. If Core returns
`plan.reportId`, use it with `kaijan_report_show` to show the saved Plan.
For a planning-only request, finish here. For a full Task, continue to Run
with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.
