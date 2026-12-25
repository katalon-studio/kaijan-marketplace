# Kaijan cloud testing

Use the tools advertised by the signed-in Core MCP server. The plugin connects
directly over HTTP. The Kaijan Engine signs in separately to the same
organization and operates the selected local application. Use the
[Setup skill](../skills/setup/SKILL.md) for connection checks.

## Task and Run

Keep the supplied testing objective, application, source and action limits.
Ask for a missing choice only when it affects the work. Find the selected
Test Environment and use its saved ID with the [Plan skill](../skills/plan-tests/SKILL.md).
For a new testing objective, use `kaijan_task_run_create`. For an authorized
retest on a Plan that still applies, use the [Run skill](../skills/run-test/SKILL.md).
Retry a request only as its original owner in the same organization.
Keep the parent Task ID and the Run ID. Read the Task’s Runs with
`kaijan_task_history_get`. A Run has Explore, Plan and Test phases.
Read the returned Plan ID with `kaijan_plan_get` for progress and saved tests.

Run only the Tests the person selected and authorized. Use the
[Run skill](../skills/run-test/SKILL.md) with the saved Plan, Environment
and current instructions. Supply the follow-up action for a repair or the
selected Test IDs for an ordinary selection. Read the returned `executionId` on
Core. If a Start reply was interrupted, recover the original Execution before
considering another Start. Read its result and screenshots with the
[Review Report skill](../skills/review-report/SKILL.md). Core can serve
the saved report while the Engine is offline.

## Presentation

Use short, plain English. Report the actual observations, verdict and
coverage limits. Keep partial findings and uncertain effects explicit.
Send an update when it gives the person a result, a decision or a blocker
they can act on. Preserve the original evidence and its attribution.

Keep proprietary Kaijan engine details, model settings, provider receipts,
token usage and cost accounting out of customer output, even when usage
data is present. Explain the application behavior, the actual blocker and
any useful recovery step. For an explicit, authorized Kaijan team request,
follow [Team analysis](../skills/review-report/SKILL.md#team-analysis).
Keep original records intact and use the applicable access boundary for
raw evidence and downloads.
