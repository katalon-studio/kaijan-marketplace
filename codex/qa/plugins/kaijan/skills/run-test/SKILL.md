---
name: run-test
description: Use the Test phase of a Kaijan Run to perform authorized tests and reopen the result.
---

# Run saved Plan tests

Use the [Setup skill](../setup/SKILL.md) to verify the selected workspace
and the Kaijan Engine's connection. Carry forward the Task’s saved Plan, authorized Tests and Test Environment.
A planning-only request ends after Plan. If the selection is unclear, ask before starting.

Call `kaijan_run_start` with the saved `planId`, selected `testIds`,
`environmentId` and a new UUID for `requestId`. Use `runInstructions`
for the person's current limits and directions. Keep the returned
`executionId`. Use it with `kaijan_run_get` or `kaijan_ui_show_report`.

## Recover an interrupted Start

From any signed-in host, repeat Start with the same request ID and exact
arguments to recover that execution. Use `kaijan_run_list` with the saved
Plan ID to see its executions. When the original request ID is unavailable
and several executions fit, ask which one to open before taking further action.

## Continue with current preparation

When continuing earlier work, read the saved Run to see which actions already
took effect. Use the [Plan skill](../plan-tests/SKILL.md) when the prepared
inputs have changed or the saved Tests no longer cover the request. Continue
with Tests from the completed Plan that the caller authorized and whose
actions are safe to repeat.

## Read the original Run

Follow [Review Report](../review-report/SKILL.md) to reopen the saved result and
its screenshots. Core can serve saved results while the Engine is offline.
Report execution state, recorded judgments and available evidence separately.
