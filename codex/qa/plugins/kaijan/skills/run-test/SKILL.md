---
name: run-test
description: Use the Test phase of a Kaijan Run to perform authorized tests and reopen the result.
---

# Run saved Plan tests

Use the [Setup skill](../setup/SKILL.md) to verify the selected workspace
and the Kaijan Engine's connection. Carry forward the Task’s saved Plan, authorized Tests and Test Environment.
A planning-only request ends after Plan. If the selection is unclear, ask before starting.

Call `kaijan_run_start` with the saved `planId`, the selected `testIds` and
the `environmentId`. When the tool accepts `attemptId`, include the one from
the Plan that supplied the selected Tests. Use `runInstructions` for the person's current limits
and directions. Read the returned execution identifier (`runId`) with `kaijan_run_get`. Use
`kaijan_ui_show_report` with the same ID to open the report.

## Recover an interrupted Start

A new Start call can start another execution. If the reply is missing, look
for the original execution ID in the tool history. Otherwise use
`kaijan_run_list` with the saved `planId` and the original `attemptId` when
available. Consider entries marked `startedInThisChat` and exclude executions
known to predate the request. Open a clear match with `kaijan_run_get`. If
several entries fit, show their times, Environments and selected tests so the
person can choose. If the lookup is unavailable or inconclusive, report the
uncertain Start.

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
