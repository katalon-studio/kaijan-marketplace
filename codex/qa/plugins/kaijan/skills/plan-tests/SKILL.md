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
the current setup. If it never committed, omitted choices resolve at admission.

Compare returned Task, Run and Plan IDs and the Engine with any prior
evidence. Check `kaijan_task_history_get` for the original Run. If the
identity or arguments are unavailable, report the uncertain outcome and
offer to inspect identifiable saved history. Do not infer a prior selection from
the current setup or issue a new request ID for a retry.

## Prepare a new Run

For an explicit full PR test, verify the connection and match the base
repository and PR number on GitHub. Use `kaijan_setup_get` to find the
connected repository ID and read its setup. Respect explicit selections.
Use the sole linked environment by default. If several are linked and
the person has not chosen one, ask which environment to use. Never change saved settings or start a driver
to make the request pass.

When Start supports PR comments, tell the person Kaijan will post one
comment and set `testPullRequest` to `github`. Use `private` if they decline
or posting is unavailable. Submit the request even when the driver is
offline or no application is linked. Never set this field for setup or
planning alone.

For other new repository Runs, including planning alone, follow
[Setup](../setup/SKILL.md) until the repository is ready. If setup is
incomplete, explain the next action and pause.

Call `kaijan_task_run_create` with the original `objective`, a fresh
`requestId` UUID and the connected UUID as `setupRepositoryId`. Omit
`engineId`. Include `environmentId` only for an explicit choice. Use the
driver assigned to that environment. Identify PR work with `pullRequest`.
Use `sourceRevisions` only for supplied standalone revisions.

If Core returns **Not started**, show the returned quality separately.
Relay its headline, action and “No test ran.” exactly. Keep the request ID and commit. Stop without polling or
reporting a Run. An intentional new attempt uses a fresh request ID.

For an accepted full PR test, relay Core’s three-line `receipt` once,
verbatim, without a build disclaimer. Give the Run ID separately.
Follow [Pull request progress](../review-report/SKILL.md#pull-request-progress)
for subsequent updates. Keep the returned `requestId`, GitHub `head`, `taskId`,
`runId` and `planId` together.
Use the captured commit even if the branch moves. For a full test, continue
with that Plan through execution and report the result for that Run.
A lost reply uses the recovery steps above.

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
`kaijan_environment_list`. Use the assigned driver for browser environments.
Use a fresh UUID for each new Run. Carry any selected `testDataId` and
include `taskInstructions` only for the person's directions or limits.

Keep the returned `taskId`, `runId` and `planId`. Read the proposed Tests
with `kaijan_plan_get(planId)`. To continue in another host, open the saved
Task with `kaijan_task_history_get` and follow the selected Run and Plan.

Reuse saved Tests when the objective, revision, Environment and action limits
still fit. To refresh the same Run, pass its `runId`, its current `planId`
and a fresh `requestId` to `kaijan_task_run_refresh`. Omit `testDataId` to keep the selection, pass a new
ID to replace it or pass `null` to clear it on request. Read the returned Plan.

Summarize the proposed tests [in chat](../review-report/SKILL.md#results-in-chat).
A Plan gives no verdict. Stop here for a plan-only request. For an authorized
full run, continue without waiting for panel interaction and
start an Execution with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.
