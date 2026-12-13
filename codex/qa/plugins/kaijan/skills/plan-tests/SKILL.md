---
name: plan-tests
description: Propose practical tests for the caller's task and available application, source or change context. Use for test planning, including planning with risk review. Planning stays separate from execution.
---

# Propose tests from current work

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and check the tools available in the current chat. Plan observable checks
and expected results for the person's task. For a new preparation, follow
[Setup](../setup/SKILL.md) when the workspace or Engine needs attention.

Use `kaijan_task_run_create` for each new testing request. Select the saved
Environment with `kaijan_environment_list`. Put the testing goal in `objective`.
Include `taskInstructions` only when the person supplies additional directions
or limits. Pass the chosen Engine's `engineId` and any selected saved
`testDataId`. If Kaijan needs an Engine choice, follow Setup and carry that
choice into the request. Identify the PR for PR work.
For a standalone follow-up, pass the existing `taskId`. Omit both for
unrelated standalone work. Generate a fresh UUID for `requestId`.

Keep the returned `taskId`, `runId` and `planId`. Read the proposed Tests
with `kaijan_plan_get(planId)`. To continue in another host, open the saved
Task with `kaijan_task_history_get` and follow the selected Run and Plan.

Reuse saved Tests when the objective, revision, Environment and action limits
still fit. To refresh the same Run, pass its `runId`, its current `planId`
and a fresh `requestId` to `kaijan_task_run_refresh`. Pass `engineId` to change
the preparation Engine. Omit `testDataId` to keep the selection, pass a new
ID to replace it or pass `null` to clear it on request. Open the returned Plan.
If a reply is lost, repeat the same operation with its original request ID
and arguments. A deliberate new request gets a new ID.

Give the person the saved tests or the progress message. If Core returns
`plan.reportId`, use it with `kaijan_report_show` to show the saved Plan.
For a planning-only request, finish here. When testing is authorized,
start an Execution with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.
