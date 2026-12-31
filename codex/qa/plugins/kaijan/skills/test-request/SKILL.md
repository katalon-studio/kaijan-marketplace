---
name: test-request
description: Help people learn what Kaijan can do and get started, or use Kaijan to plan tests, test an application or change, and report the results. Also handles review of requirements or risks, assessment, and authorized fixes.
---

# Carry the testing request to its result

Only Kaijan executes a requested Kaijan test. If Kaijan cannot proceed,
[report the outcome and stop](../review-report/SKILL.md#when-kaijan-cannot-proceed).
Never take over the test with a browser, Computer Use, scripts or local commands.

Keep progress and results [in chat](../review-report/SKILL.md#results-in-chat),
including replans and retests. For pull request test updates, follow [Pull request progress](../review-report/SKILL.md#pull-request-progress)
from acceptance through the confirmed end of the run.

Use the [shared Product MCP guidance](../../references/local-capabilities.md).

## Help the person get started

When the person asks what Kaijan can do or how to start, answer briefly in
terms of the result they can get: a test plan, an executed test, or a report
they can review. Use what they have shared to suggest a first action they
can take in this chat. Choose it based on their goal and the available
context. A change or behavior can lead to a plan, a selected test can lead
to running it, and a saved result can lead to reviewing it.

Make the suggested action easy to take. Give a request they can send and
reuse their stated target, source, selected test, or report. When an
application is known but the goal is open, help them choose what to check
without asking for the application again. With no useful context, give a
fillable request: “Use Kaijan to plan tests for [behavior or change].
Here is the context: [app address, ticket, or pull request].”

If the suggested action requires a connection you know is missing, explain
the existing connection step for this chat, such as **Set up** when available.
A question about capabilities alone does not start Setup, planning, or a test.
A question about what Kaijan did in a past Run asks you to explain that result.
When the person also explicitly asks for planning or execution, continue with
the requested work below.

## Carry out the requested testing work

For an ordinary PR request, including “test again” in a fresh chat,
[submit the request](../plan-tests/SKILL.md#submit-a-new-run) with
`reuseCurrentPlan: true` after setup and checkout checks. Kaijan runs
the outstanding tests or every saved test if all passed. If no Plan
applies, continue with the new Plan. Never infer the selection from chat.
For an explicit Retest, a repair after an Execution or a standalone
“test again”, follow [Fix and retest](#fix-and-retest) first.

For a new request to test a code change, [find its GitHub pull request](../plan-tests/SKILL.md#find-the-pull-request)
before starting a Run, even if the person omitted the PR number. Never
fall back to standalone planning when the PR is missing or uncertain.
Keep explicit standalone requests and plan-only work on their own paths.

A new testing objective starts a Run within a Kaijan Task. Its phases are
**Explore**, **Plan**, and **Test**. Continue the same Task for the same PR
or named standalone effort. Give Kaijan the original objective, the change,
the current target and relevant earlier results. Report fresh observations
separately from earlier evidence.

Keep the caller's original task, selected application and any source, target and
action constraints. Identify the testing objective using the shared guidance
before choosing checks. Keep unknown requirements open. A plan-only request
ends at the plan. A full test
request with sufficient inputs can proceed through execution and report under
the same authority.

Reuse the selected Test Environment and any saved Test Data that fit the
current request. Look for existing records before
creating another or asking the person for a value that is already available.
Follow the person's explicit selection. If a missing input or a choice among
matching records matters, ask for that decision.

- Use [plan-tests](../plan-tests/SKILL.md) for requested planning or to prepare
  tests for a full request. Give it the original task and relevant attributed
  sources, including the actual frozen change when the request concerns a
  change. Planner derives scenarios from these inputs. Cover ordinary requested behavior and acceptance conditions as well
  as relevant risks. Keep assumptions distinct from supplied requirements.
  Read the saved Test plan with [review-report](../review-report/SKILL.md).
  Save a Plan for a complete caller-supplied scenario before execution.
- For authorized execution, use [run-test](../run-test/SKILL.md) with the exact
  saved Plan and the requested selection.
  The saved Plan supplies the
  target and inputs. Kaijan runs the selected tests, assesses retained
  evidence and saves a combined report. Identify any tests left unexecuted.
  Only perform independent testing when the person explicitly requests it
  separately. Label those observations separately from Kaijan’s results.
- Read the actual saved result with [review-report](../review-report/SKILL.md).
  Include the review findings and any partial preparation when requested.
  Keep execution status, actual observations, assessment and coverage distinct.
  Keep the Task, Run, selected Plan and Execution IDs together. Report the
  specific missing source or input if it blocks a requested outcome.

When the server offers `kaijan_capabilities_list`, use it for action availability and connection guidance.
Verify the responding build, inference and application access separately when
needed. Pass authorized related-work discovery scope to `plan-tests`.

Use the caller's selected or authorized sources and reuse context already
available. Ask a native host Question only when the task cannot be completed
without the person's answer. When a task
depends on the running application matching a local checkout, retain the actual
revision and dirty content digests, how the target was started, and observations
that connect the listener and served build to the source. Supply these as
attributed host observations with capture times and any gaps, separate from UI
evidence. Refresh affected observations after a source or server change.

## Fix and retest

For a lost Start reply, [recover the original request](../run-test/SKILL.md#recover-an-interrupted-start)
before checking status. For an explicit PR Retest,
even in a fresh chat, [check for a saved Plan](../run-test/SKILL.md#before-a-pr-retest)
before choosing an earlier Execution. A Plan that timed out before testing
can have runnable tests even if the previous run passed.

For a repair after testing, open the selected Execution with
`kaijan_execution_get` and [review its evidence](../review-report/SKILL.md).
Identify the expected behavior, observation, source revision and actual target.
If the Environment or saved coverage is missing, use the Execution’s
`planId` with `kaijan_plan_get` to recover it before choosing a scope.
Distinguish a product failure from a blocked test. Only the coding agent may
edit the application or push a fix, within the person's permission for each.
Kaijan tests the application. Verify which build the target serves after a push.

### Pull request repairs

Choose the action in this conversation without another model call. Explain
the choice in one sentence. Before requesting any test, match the base
repository and PR number. Compare the selected Execution’s tested source
commit with GitHub’s current full `head.sha`. Check whether that head
contains the intended repair, even for
a remote Environment. A clean checkout can have unpushed commits and a
different head can contain someone else’s change. If the revision or
publication is uncertain, explain what is missing and pause before testing.
Unrelated edits alone do not block testing. Keep the
[ordinary local-change notice](../plan-tests/SKILL.md#check-the-pr-checkout).

- **Repair still local**, including uncommitted edits or an unpushed commit:
  explain that Kaijan would test the old code and the fix needs pushing to
  this PR. Use existing permission to commit and push only the repair to
  the intended branch. Ask only for missing permission. Start nothing while
  waiting. If declined, leave the fix local and stop. After a push, read
  GitHub again. On failure or a missing repair, explain and stop.
- **New PR head** containing the fix, however small: explain why it needs
  **Test this pull request**. [Plan a full test](../plan-tests/SKILL.md)
  on that head in the same Task and [run the new Plan](../run-test/SKILL.md).
  Never reuse the old selection. If the person explicitly chose only Retest,
  ask before expanding scope.
- **Same commit**, for example after correcting Environment settings:
  for “test again”, submit the ordinary PR request with `reuseCurrentPlan: true`.
  For an explicit PR-wide Retest, check current
  PR status first. After a successful lookup, send the eligible saved
  reference even if this chat shows only passes. Kaijan uses your latest full test set for this
  PR commit and Environment. Include every Failed, Blocked or Not run
  test in that set, even those omitted from the latest Execution.
  Each test keeps its latest result until selected again. A selection that
  ended without a result counts as Not run. Skip passes. If the person
  names a subset, run only those [selected tests](../run-test/SKILL.md)
  with explicit `testIds` instead of requesting a Plan-wide Retest.
  If an explicit selection is empty, relay the reason and stop.
  Honor an explicit request for a new Plan on this commit too.
  Before sending either form of Retest, follow the
  [PR Retest check](../run-test/SKILL.md#before-a-pr-retest) once.

Check the serving build independently. Report each previously failed test
by name only from the new Execution’s `prQuality.comparisons` in
[`kaijan_execution_get`](../review-report/SKILL.md#compare-previous-failures).
Say “Fixed: {test name}.” for a linked pass or “Still failing: {test name}.”
for a linked failure.
Leave blocked, unfinished or unlinked checks unconfirmed. Never infer a
match from similar titles, reused IDs or the overall verdict.

### Non-PR repairs

Identify the requested action before weighing regression risk. **Retest**,
**Retest all** and **Replan** are explicit choices. Keep **Retest** limited
to failed and incomplete tests even when the change affects every test.
A wider impact alone never authorizes a wider selection.
Likewise, **Retest all** after a targeted fix still runs every saved test.
If the choice conflicts with the authorized scope, ask before starting.

When the person leaves the action open, as in “test again”, use your own
judgment from the request, diff, prior outcomes and saved coverage.
Explain the choice briefly and proceed when authorized. Do not call another
model to decide. Ask only for missing context or authority.

- **Retest** suits a targeted fix. From the selected Execution, rerun only
  failed and incomplete tests, including selected tests left unfinished.
  Exclude earlier passes and tests outside that selection. If none qualify,
  explain why and stop without starting an Execution.
- **Retest all** suits wider regression risk within existing coverage. Run
  every test in the original saved Plan, even earlier passes and tests
  omitted from the selected Execution.
- **Replan** suits changed requirements or gaps in coverage. Use the
  [planning skill](../plan-tests/SKILL.md) for a new Run in the same Task.
  Review the latest changes, refresh affected exploration as needed, generate
  a new Plan and [run its tests](../run-test/SKILL.md).

### Run a saved selection and report results

For a saved choice, [run the selected tests](../run-test/SKILL.md) with
the original Plan, IDs and expectations. Skip exploration and planning.
If access, results or the target prevent safe selection, describe the block.
If the Plan is incompatible, explain why and offer a full PR test or, for
standalone work, Replan. Never switch silently or use checkpoint restart
to retest a repair.

Link the original and new results with their evidence. Report the action,
Environment, verified build or revision (or what remains unknown), tests run
versus total Plan size, and any persistent failures or blocks. Label a passing
subset explicitly. Earlier passes remain historical. Stop after reporting
unless the person authorizes another repair.

For Stop or an uncertain reply, use the original operation's recovery path
in its owning skill. Preserve partial results and reconcile uncertain effects
before starting any separate execution.
