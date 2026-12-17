---
name: run-test
description: Use the Test phase of a Kaijan Run to perform authorized tests and reopen the result.
---

# Run saved Plan tests

Use the [Setup skill](../setup/SKILL.md) to verify the selected organization
and the Kaijan Engine's connection. Carry forward the Task’s saved Plan, authorized Tests and Test Environment.
A planning-only request ends after Plan. If the selection is unclear, ask before starting.

Call `kaijan_execution_start` with the saved `planId`, selected `testIds`,
`environmentId` and a new UUID for `requestId`. Use `runInstructions`
for the person's current limits and directions. Keep the returned
`executionId`. Use it with `kaijan_execution_get` or `kaijan_ui_show_report`.

Pass the chosen `engineId` when starting on a selected Engine. A retained
preparation stays on its original Engine. To change that Engine, refresh
the Plan there first and recheck the selected Tests.

For a requested future start, resolve the time zone and set `schedule.startAt`
to the earliest start time in UTC. Confirm the saved schedule separately
from evidence that testing started.

If the person requests a completion notification, set `notifyOnCompletion`
on Start for their verified account email, the Run’s pull request, or both
as requested. Omit it when they ask for neither. If the tool lacks this
option or a requested channel is unavailable, tell the person before starting.
Let them choose whether to change the request.
The selection returned by Start records what was requested. Report acceptance,
delivery or failure only when the corresponding provider evidence is available.

## Stop one Execution

When asked to stop, identify the saved Execution. If several match, ask
which one. From either signed-in host, call `kaijan_execution_stop` with its
`executionId`. Only the owner can stop it. If the reply is uncertain,
repeat Stop for that same ID. Read `kaijan_execution_get` until the Execution
settles. Report the final state and any recorded cleanup separately.
A stopping request does not confirm that work or cleanup has finished.

## Recover an interrupted Start

If the Start reply was lost, retry only as the original owner in the same
organization. Reuse the original request ID and exact arguments to recover
the same Execution. If ownership is uncertain, read the saved work without
calling Start. Use `kaijan_execution_list` with the saved
Plan ID to see its executions. When the original request ID is unavailable
and several executions fit, ask which one to open before taking further action.

## Resume an interrupted Execution

When the owner asks to continue, read the interrupted Execution and its
evidence. Call kaijan_execution_restart in the same organization with
`restartFromExecutionId` and a fresh UUID for `requestId`. Recover a lost
reply with the same arguments. Follow the returned `executionId`. Restart
uses the saved checkpoint and excludes Tests with finished judgments.

If Restart returns `needs_reconciliation`, check the saved evidence and
current application before repeating any action. If the effect is unclear,
ask the person. Once established, repeat Restart with `resolution` containing
the returned `commandId`, the interrupted `action`, the observed `effect`
(`applied` or `not_applied`) and the supporting `observation`.

If all Tests finished, open the original result. If the checkpoint is
unavailable or incompatible, review prior effects and confirm which Tests
are authorized and safe to start again.

## Continue with current preparation

When continuing earlier work, read the saved Execution to see which actions already
took effect. Use the [Plan skill](../plan-tests/SKILL.md) when the prepared
inputs have changed or the saved Tests no longer cover the request. Continue
with Tests from the completed Plan that the caller authorized and whose
actions are safe to repeat.

## Read the original Execution

Follow [Review Report](../review-report/SKILL.md) to reopen the saved result and
its screenshots. Core can serve saved results while the Engine is offline.
Report execution state, recorded judgments and available evidence separately.
