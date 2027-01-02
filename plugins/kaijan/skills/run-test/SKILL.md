---
name: run-test
description: Run the requested tests from a saved Kaijan Plan. Match a request for one test to one saved test or ask which one before starting. Reopen the result.
---

# Run saved Plan tests

Only Kaijan executes a requested Kaijan test. If Kaijan cannot proceed,
[report the outcome and stop](../review-report/SKILL.md#when-kaijan-cannot-proceed).
Never take over the test with a browser, Computer Use, scripts or local commands.

Keep progress and results [in chat](../review-report/SKILL.md#results-in-chat),
including replans and retests. For pull request test updates, follow [Pull request progress](../review-report/SKILL.md#pull-request-progress)
from acceptance through the confirmed end of the run.

Use the [Setup skill](../setup/SKILL.md) to verify the selected organization
and the Kaijan Engine's connection. Carry forward the Task’s saved Plan, authorized Tests and Test Environment.
A planning-only request ends after Plan. Resolve “test again” with the
[repair guidance](../test-request/SKILL.md#fix-and-retest). Ask only if
the authorized scope or the intended run remains unclear.

For an ordinary selection, match the request to the saved test titles and
steps before announcing what will run. If the person asks for one test,
send only its ID in `testIds`. If there is no unique match, ask which test
they mean and wait for their answer before starting. Use the whole Plan
only when the person has authorized all its tests.

## Before a PR Retest

For a lost Start reply, go straight to [recovery](#recover-an-interrupted-start)
before checking status. For an explicit PR-wide Retest,
call `kaijan_pull_request_status_get` once with the base `repository` and
PR `number`. Skip this lookup for named tests or a specific prior Execution.

- If the lookup fails or is unavailable, explain that Kaijan could not
  confirm which tests remain. Stop before using an earlier Execution.
- If Kaijan returns `expiredPlanRetest`, testing timed out after planning.
  Use its `planId` and `environmentId` with the response’s `head` as the
  saved PR commit. Stop if these differ from the requested target.
  Skip the Execution lookup and continue with the checkout check below.
- For a known timeout before testing, including one just reported in
  `progress.reason`, if the saved target or
  Start option is missing, explain that chat cannot Retest this Plan.
  Share the returned `insightUrl` when available and stop. Never substitute
  an older Execution or a full test.

For other PR Retests, including a named subset with explicit `testIds`,
resolve [PR repairs](../test-request/SKILL.md#pull-request-repairs).
If the saved result is out of date, stop Retest and offer a full PR test.

Once the selection is ready, apply the [checkout check](../plan-tests/SKILL.md#check-the-pr-checkout)
with the saved Environment. Compare the saved commit and this Mac’s HEAD
separately with GitHub’s current full `head.sha`. If the PR head
has moved, the result is out of date. A local mismatch confirmation cannot
override that. After every Yes, repeat the shared comparison of local
HEAD and the PR head before Start. A changed PR still stops Retest.
Keep the same Plan and selection. Never request a new Plan for Retest.

The saved Plan supplies the PR source. A Yes authorizes one Start.
The checkout comparison alone supplies neither the intended application
commit nor an observation of the running build.

## Start the Execution

Call `kaijan_execution_start` with `planId`, `environmentId` and a new UUID
for `requestId`. Use `runInstructions` for the person's current limits and directions.

For an ordinary first Start, use the completed `plan` from `kaijan_plan_get`.
Send its `planId` and `environmentId` with a nonempty `testIds` array. For a
full PR test authorized to run the whole Plan, copy every `plan.tests[].id`
once, in Plan order. For a subset, copy only the authorized IDs. Omit
`followUp` and `retestExpiredPlan`. Stop if the Plan is empty, stale or
the selection is unclear. Never infer permission from missing IDs.

If Kaijan explicitly rejects the ordinary selection before dispatch
(`-32602`), correct the selection once using only `testIds` from the same
Plan and authorized scope. Keep the same `requestId` and other settings.
Do not create another Run or Plan. Stop on a second rejection. If dispatch
is uncertain or the reply was lost, [recover the exact request](#recover-an-interrupted-start)
without changing any arguments.

For `expiredPlanRetest`, use the two returned IDs and set
`retestExpiredPlan: true`. Omit `testIds` and `followUp`. The saved tests
get a fresh time limit. By default, leave the notification fields out.
Kaijan posts a GitHub update only if `expiredPlanRetest.publishGithub`
is true. Tell the person when this applies. For a private retry set
`keepPrivate: true`. For an explicit change set `notifyOnCompletion` to
the requested channels instead. If the Plan is no longer eligible, relay
the reason and stop.

If the first Start for a full PR test returns **Out of date**, keep the
original Plan and its commit together. Offer a full test of the new commit
and stop. Do not retry the old Plan or start a replacement automatically.
Report **Canceled** only when Kaijan confirms the cancellation. A temporary
GitHub lookup failure is not proof of a changed commit. For a retry, use
the [same Start request](#recover-an-interrupted-start).

If a PR Retest, including a named selection, returns **Not started** on
the first reply or recovery, follow [Pull request progress](../review-report/SKILL.md#pull-request-progress).
Include the saved `runNumber` and the exact `insightUrl` as **Open PR in Insight**
when returned. Relay the reason and action. End with “No test ran.”
Stop without retrying or polling. This request has no Execution.

When Start returns an `executionId`, follow that same Execution with
`kaijan_execution_get`.

For a full PR test on a new commit, run the new Plan as an ordinary full
selection without `followUp`. For repairs after an Execution, omit `testIds`.
Send `followUp` with the original `executionId` and `action`.
For `retest` or `retest_all`, pass the original `planId`. For PR `retest`,
Kaijan resolves the current set. Use the returned Plan and Execution IDs
for progress and evidence. If they refer to a replacement Plan, identify
it and keep the older result separate. For an explicitly named historical
selection, send its Plan and `testIds` without `followUp`. For `replan`,
pass the new Plan from the [linked Run](../plan-tests/SKILL.md#prepare-a-new-run).
If the tool supports `followUp.expectedTargetCommit`, supply the full
application commit intended for this attempt when known. Only set
`followUp.observedTargetCommit` from a direct reading of the running target
for this attempt. A push, a person's statement and an earlier result cannot
verify the serving commit. Omit unknown fields. Attribute reported builds
to their source. If the target differs or is unavailable, explain what you
found. When permission is limited to the intended build, wait for that build
or authorization to test another. Record both commits if authorized to
proceed on a different build. A pre-start observation alone cannot confirm
what ran later, especially after a queue or scheduled delay.
Check the returned `followUp.selectedTestIds`, `total` and `scope` against
the saved result. A selection records requested work. Report what actually
ran from Execution evidence. If the tool lacks follow-up support, explain
the limitation and stop before starting an ordinary selection.

Use the environment’s assigned test driver. Omit engineId for browser tests.
If a retained preparation uses a different driver, explain the conflict and offer Replan.
Report **Tested on** from the actual execution environment and driver when available.
Keep private addresses and driver names out of GitHub comments.

For a requested future start, resolve the time zone and set `schedule.startAt`
to the earliest start time in UTC. Confirm the saved schedule separately
from evidence that testing started.

For ordinary selections and `followUp`, when Start says it posts progress for a
connected pull request, tell the person and use `notifyOnCompletion` as Start directs.
Respect a request to keep results private. For other tests, if the person
requests a completion notification, set `notifyOnCompletion`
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
the original reply. For **Not started**, [report the refusal and stop](#start-the-execution).
If ownership is uncertain, read the saved work without
calling Start. Use `kaijan_execution_list` with the saved
Plan ID to see its executions. If the list is interrupted,
[recover that read](../review-report/SKILL.md#recover-an-interrupted-read).
When the original request ID is unavailable
and several executions fit, ask which one to open before taking further action.

## Resume an interrupted Execution

When the owner asks to continue, read the interrupted Execution and its
evidence. If `restartAvailable` is false, keep the saved results and explain
any uncertain effects. Do not offer checkpoint Restart. A request to resume
does not start a separate Run. If the owner already requested a Retest or
full test, use that request without asking again. Otherwise explain the
choices and wait for the owner to choose.

Otherwise, call kaijan_execution_restart in the same organization with
`restartFromExecutionId` and a fresh UUID for `requestId`. Recover a lost
reply with the same arguments. Follow the returned `executionId`. Restart
uses the saved checkpoint and excludes Tests with finished judgments.

If Restart returns `needs_continuation_review`, no new Execution has started.
Read the saved Plan and the original evidence. Keep the saved judgments and
leave interrupted tests unassessed. For a parallel Run, review every
`unassessedTestIds` entry. An unconfirmed opening can cover a whole
browser attempt. Never replay it or request a new judgment. Check each
returned command against the evidence and current application state,
including acknowledged writes. If any effect is uncertain, stop and explain
which command needs clarification.

For each candidate, check the setup, data, prerequisites and prior effects.
Include only authorized tests that can start independently in an isolated
browser, without relying on another test or repeating a prior write. Explain
each exclusion. Never infer independence from order. If none qualify, stop.
Otherwise call Restart again with the original IDs and `continuation`. Use
the returned `reviewId`, one `effects` entry per listed command (commandId,
effect and observation) and one `independentTests` entry per chosen test
(testId and supporting prerequisites). Omit secrets. Reopen both Executions
and report their counts separately. If review is unavailable, do not use
Start to bypass it.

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
