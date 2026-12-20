---
name: plan-tests
description: Propose practical tests for the caller's task and available application, source or change context. Use for test planning, including planning with risk review. Planning stays separate from execution.
---

# Propose tests from current work

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and check the tools available in the current chat. Plan observable checks
and expected results for the person's task.

## Recover an interrupted request

If a Run creation or refresh reply was lost, verify the original service,
member and organization with `kaijan_connection_status` before checking
readiness or changing setup. Use `loki_connection_status` only if the
server lists just the older name. Reuse the authorized session. Repeat the original tool
call with the same `requestId`, arguments and omissions. Preserve the
objective, repository ID, explicit choices, PR or source, test data and
instructions exactly. Core returns an accepted request before resolving
defaults. If it never committed, omitted choices resolve at admission.

Compare returned Task, Run and Plan IDs and the Engine with any prior
evidence. Check `kaijan_task_history_get` for the original Run. If the
identity or arguments are unavailable, report the uncertain outcome and
offer to inspect identifiable saved history. Do not guess from current
defaults or issue a new request ID for a retry.

## Prepare a new Run

For a new repository Run, including a direct planning request, follow
[Setup](../setup/SKILL.md) until the repository is ready for this request.
Use the member’s **My default** from setup, including for a PR. Never infer a shared target from another request.
Carry forward its repository ID, the original objective and any one-time
choices. If setup is incomplete, explain the next action and pause.

When ready, call `kaijan_task_run_create` with the original `objective`, a
fresh `requestId` UUID and the connected UUID as `setupRepositoryId`.
Omit each defaulted field independently. Include `engineId` or
`environmentId` only for a one-time override. Identify PR work with
`pullRequest`. Use `sourceRevisions` only for supplied standalone revisions.

For Replan after an Execution, call `kaijan_task_run_create` with its
`taskId`, `replanFromExecutionId` set to the original Execution ID, the
authorized Environment, updated objective and a fresh request ID. Omit
`setupRepositoryId` and `pullRequest`. A linked Task identifies its PR.
For standalone work, include known latest `sourceRevisions`. Once the Plan
is ready, [execute it](../run-test/SKILL.md) with the same original ID and
the `replan` action.

For an existing standalone Task, pass `taskId` and its selected
`environmentId` without `setupRepositoryId` or a PR. For unrelated work
without a repository, omit both IDs and use a saved Environment from
`kaijan_environment_list`. Include the selected Engine for these requests.
Use a fresh UUID for each new Run. Carry any selected `testDataId` and
include `taskInstructions` only for the person's directions or limits.

Keep the returned `taskId`, `runId` and `planId`. Read the proposed Tests
with `kaijan_plan_get(planId)`. To continue in another host, open the saved
Task with `kaijan_task_history_get` and follow the selected Run and Plan.

Reuse saved Tests when the objective, revision, Environment and action limits
still fit. To refresh the same Run, pass its `runId`, its current `planId`
and a fresh `requestId` to `kaijan_task_run_refresh`. Pass `engineId` to change
the preparation Engine. Omit `testDataId` to keep the selection, pass a new
ID to replace it or pass `null` to clear it on request. Open the returned Plan.

Give the person the saved tests or the progress message. If Core returns
`plan.reportId`, use it with `kaijan_report_show` to show the saved Plan.
For a planning-only request, finish here. When testing is authorized,
start an Execution with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.
