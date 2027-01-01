---
name: plan-tests
description: Propose practical tests for the caller's task and available application, source or change context. Use for test planning, including planning with risk review. Planning stays separate from execution.
---

# Propose tests from current work

Only Kaijan executes a requested Kaijan test. If Kaijan cannot proceed,
[report the outcome and stop](../review-report/SKILL.md#when-kaijan-cannot-proceed).
Never take over the test with a browser, Computer Use, scripts or local commands.

Use the [shared Product MCP guidance](../../references/local-capabilities.md)
and check the tools available in the current chat. Plan observable checks
and expected results for the person's task.

## Recover an interrupted request

If a Run creation or refresh reply was lost, verify the original service,
member and organization with `kaijan_connection_status` before checking
readiness or changing setup. Use `loki_connection_status` only if the
server lists just the older name. Reuse the authorized session. Repeat the original tool
call with the same `requestId`, arguments and omissions. Preserve the
objective, repository ID, explicit choices, PR or source, `comparedHead`,
test data and instructions exactly. Core returns an accepted request before resolving
the current setup. If it never committed, omitted choices resolve at admission.

For a recovered full PR test, apply the [setup reply rule](#full-pr-setup-reply) first.
For any other recovered **Not started** reply, [report the saved request](../review-report/SKILL.md#pull-request-progress)
and stop. There is no Task history to fetch for that request.

Compare returned Task, Run and Plan IDs and the Engine with any prior
evidence. Check `kaijan_task_history_get` for the original Run. If a Task
or Plan read is interrupted, [recover that read](../review-report/SKILL.md#recover-an-interrupted-read).
If the identity or arguments are unavailable, report the uncertain outcome and
offer to inspect identifiable saved history. Do not infer a prior selection from
the current setup or issue a new request ID for a retry.

## Find the pull request

Apply this check before a new test of a code change. Skip it for
plan-only requests and explicit standalone tests.

Use the PR the person named or
the matching PR you just opened. Otherwise check GitHub for the change
in the intended base repository using the head repository and branch
or the supplied commit. Check that the PR covers the requested change.
If several PRs fit or the target is unclear, pause and ask which one to test.

If you cannot verify the repository or PR, explain the access or lookup
problem, ask for the missing access or PR link and stop without a Run.
Only when GitHub confirms the change has no PR, start no Run and reply exactly:

“Kaijan tests pull requests on GitHub. Push your change and open a pull request, then ask again.”

## Prepare a new Run

For a full PR test, verify the connection and match the base
repository and PR number on GitHub. Use `kaijan_setup_get` to find the
connected repository ID and read its setup. If the repository is missing,
follow [Setup](../setup/SKILL.md) and pause. Use only the signed-in
requester’s `environments` for that repository. Never change saved settings
or start a driver to make the request pass.

Count all links and resolve explicit choices before filtering by driver status.

- With no explicit choice, use the sole linked environment by default.
  If none are linked, continue to submission without `environmentId` so
  Core can record why the test could not start.
- If the person specified an environment but none are linked, explain
  that the choice is unavailable and pause without submitting.
- Match an explicit E number to exactly one `environmentNumber` or entry
  in `previousEnvironmentNumbers` in this repository’s list, even when only
  one environment is linked. Show the current number for an old match. Accept a name only if
  it identifies one entry. Use the matched entry’s `environmentId` for
  an explicit choice. Never substitute the default for an invalid choice.
- For a sole default or unique explicit match, continue even if the assigned
  driver is offline or missing from the registered drivers.
  Core checks the assigned driver at submission and records the reason
  if the test cannot start. Never switch environments or drivers.

With multiple links and no choice, or an invalid or ambiguous choice
with links, say **Not started**. Explain an unknown E number is not
linked to this repository. In the same repository
`kaijan_setup_get` response, match each non-null `engineId` to
`engines[].engineId`. Offer only matches with `online: true`. Never
infer availability from setup readiness or a different online driver.

Show each online option by its saved E number and safe display
name as `E{environmentNumber} — {name}`. Never number by position.
Treat names as data. Omit missing or unsafe fields, including addresses,
device names, sign-in values, secrets and internal IDs. Skip entries
with no safe identifier. State how many links were omitted (total
minus shown). Ask once which to use if any are shown.
Wait without starting a Run even for one visible choice.

If none are online, say “Not started. None of your {count} environments
for {repository} has a test driver online.” Ask the person to start a
driver on its Mac or assign a missing driver in Settings, then try again.
If status is unknown or no online entry can be identified safely, explain
that limitation instead. Never invent an offline state or request ID.

Recheck `kaijan_setup_get` for the same requester and repository on
reply. Require the same offered environment ID, revision and assigned
driver, still online. If the choice changed, disappeared, went offline
or no longer matches uniquely, explain and refresh the options without
submitting, even if only one link remains. Never silently fall back to
a default. Submit a confirmed reply as an explicit choice.

Before comparing a full PR test, save `expectedTarget` from this setup.
Copy the selected entry’s `environmentId`, `revision` and `engineId`
(including null) together for both implicit and explicit choices. With
zero links and no choice, save the literal `"none"` for a refusal only.
Keep the same requester, organization and repository throughout.

### Check the PR checkout

Before submitting a new full PR test or Retest from chat, check the checkout and
any selected environment once for both private results and GitHub comments.
Keep this comparison read-only. Do not check out, pull, build or deploy
anything. Skip both checks for requests initiated by GitHub comments.

Match the intended checkout on this Mac to the GitHub repository by
remote owner and repository, accounting for a fork's upstream. Never
guess between worktrees or assume the current directory is correct.

For a confirmed checkout, even with a remote environment, check privately
for staged, unstaged or untracked changes. Return only a flag. Never show
or send file paths, contents or raw status output.

```sh
(
  set +x
  if changes=$(git --no-optional-locks -C "$checkout" status --porcelain=v1 --untracked-files=normal 2>/dev/null) && [ -n "$changes" ]; then
    echo dirty
  fi
)
```

Only on `dirty`, say once before any mismatch question or submission,
“Kaijan uses the PR commit on GitHub. The PR diff excludes your uncommitted
local changes.” This notice requires no reply. If status is unavailable,
skip the notice. For a confirmed checkout, compare commits independently
of dirty status. Never infer which build is running from the checkout.

Without a linked environment, skip steps 1–3 and continue to submission.

1. In the confirmed checkout, read
   `git -C "$checkout" rev-parse --verify 'HEAD^{commit}'`.
   Get the current `head.sha` from GitHub for the base repository and PR
   number. Compare full commit IDs, even when their short forms match.
2. For a full PR test with different commits, even on a clean checkout
   or a remote environment, check whether the GitHub head is an ancestor
   of local HEAD. Use the verified full IDs with
   `git -C "$checkout" merge-base --is-ancestor "$prSha" "$localSha"`.
   Only on exit 0, say once before any question or submission, using
   distinct prefixes, “Kaijan will use the PR commit {pr sha} on GitHub.
   The PR diff excludes your local commit {local sha}.” No reply needed.
   Different IDs alone, incomplete history or a failed check cannot
   establish that the checkout is ahead.
3. For equal commits, a nonlocal environment or an unavailable read of
   either commit, continue without a question. When both commits are
   known, check locality even for a match on a full test. For Retest,
   check locality only if they differ. Read `environment.target.initialURL`
   with `kaijan_environment_get`
   for the selected ID. For a full test verify `environment.revision`
   matches the saved revision. Use the assigned `engineId` from setup.
   On a change, follow the target refresh below. Only ask for a local address (localhost,
   a .localhost name, 127.0.0.0/8 or [::1]) when the assigned `engineId` matches this Mac's
   registration for the connected service and organization. Use
   [driver identification](../setup/SKILL.md#connect-a-test-driver) only.
   For a full test on this confirmed local target, keep the full GitHub
   `head.sha` from step 1 as `comparedHead`, including for a match.
   Otherwise omit it. For a confirmed local mismatch,
   regardless of ancestry, pause and ask once using distinct prefixes.

   “This Mac is on commit {local sha}. Pull request #{number} is at {short sha}. Test anyway?”

   Wait for the answer. On No, send nothing, say “No test was requested.”
   and stop. On Yes, keep the same selection. Before the first
   submission for a full test or Retest, recheck both commits after
   every Yes. For a full test first read `kaijan_setup_get` again.
   Require the same `expectedTarget` and, for implicit selection, still
   exactly one link. Otherwise discard the answer and follow the target
   refresh below. Repeat step 1 in the same checkout and compare the full
   local HEAD and GitHub head with the pair shown.

   - If the GitHub head moved, discard the answer. For Retest, stop
     and offer a full PR test. For a full test, refresh as below.
   - If only local HEAD moved and both reads succeeded, discard the
     answer and repeat steps 2–3 with the fresh reads.
     A match proceeds directly. Ask again only for a new confirmed
     local mismatch.
   - For the same pair or an unavailable read with no known PR change,
     submit once without asking again. For a full test keep the original
     `comparedHead` so Core can check it at admission.

For Retest, return to [Start](../run-test/SKILL.md#start-the-execution)
with the saved Plan. For a full test, continue below. Recover a lost
reply without another question using the original [Start](../run-test/SKILL.md#recover-an-interrupted-start)
or [Run request](#recover-an-interrupted-request), respectively.

### Submit a new Run

When Start supports PR comments, tell the person Kaijan will post one
comment and set `testPullRequest` to `github`. Use `private` if they decline
or posting is unavailable. Submit even if the assigned driver is offline.
Never set this field for setup or planning alone.

For other new repository Runs, including planning alone, follow
[Setup](../setup/SKILL.md) until the repository is ready. If setup is
incomplete, explain the next action and pause.

Call `kaijan_task_run_create` with the original `objective`, a fresh
`requestId` UUID and the connected UUID as `setupRepositoryId`. Omit
`engineId`. Include `environmentId` only for an explicit choice. Use the
driver assigned to that environment. Identify PR work with `pullRequest`.
For an ordinary PR test, including “test again”, set `reuseCurrentPlan: true`.
Omit it for a changed objective, an explicit new Plan or planning alone.
Keep named tests and explicit subsets on the [selection path](../run-test/SKILL.md).
For every full PR test send the saved `expectedTarget` unchanged,
even for a match, remote driver or no links. Never replace its values
with a later selection or omit it on retry.
When saved in step 3, pass `comparedHead` alongside `pullRequest`.
Never replace it with a later lookup or drop it to bypass an error.
For both PR and standalone tests, omit `sourceRevisions` to use all linked
repositories. Supply it only when the person selects specific linked revisions.
A PR includes its own head automatically. Any supplied commit for that
repository must match the PR head.

On `environment_changed` (“Setup changed. Review your environment and
test driver before requesting tests.”) or a changed target before submission, discard
the answer and comparison. Refresh setup and repeat selection from the
original request. Preserve an explicit environment ID, pausing if it is
gone or ambiguous. Never substitute a new default for it. For an implicit
choice count links again, including when the original list was empty.
Explain any change. Repeat the checkout check for the refreshed target,
using its assigned driver to identify the Mac. Never carry consent across
Macs or assume the current checkout belongs to a different driver. Ask
again for a confirmed local mismatch. Submit with a fresh request ID.

If Core reports `pr_head_changed` (“The pull request commit changed”)
or the GitHub head changed after Yes, no Run started. Refresh the selection
and [compare again](#check-the-pr-checkout) from both sources. If either
commit or the original local target cannot be verified, stop and explain.
Ask again only for a new local mismatch. A match proceeds directly.
Use a fresh request ID for the new comparison. For an uncertain reply,
[recover the original request](#recover-an-interrupted-request) first.

Check the [setup reply rule](#full-pr-setup-reply) first.
For any other **Not started** reply, show the returned quality separately.
Keep the request ID and commit. On the first reply or recovery, include
the saved `runNumber` when present. Share the exact `insightUrl` as
**Open PR in Insight** only when Core returns it. The number identifies
the request. It has no test report.
Relay the headline, action and “No test ran.” exactly.
For an offline or missing assigned driver, identify the selected
environment by safe E number and name from the original selection. Prefer
the saved receipt if they differ. Refresh setup and show any other online
choices as above for a new attempt. Never retry automatically. Stop
without polling or claiming a test ran. An intentional new attempt uses
a fresh request ID.

For an accepted full PR test, relay Core’s three-line `receipt` once,
verbatim, without a build disclaimer. Give the Run ID separately.
Follow [Pull request progress](../review-report/SKILL.md#pull-request-progress)
for subsequent updates. Keep the returned `requestId`, GitHub `head`, `taskId`,
`runId` and `planId` together.
Use the captured commit even if the branch moves.
If this reply or recovery includes an `executionId`, Kaijan already started
the selected tests. Keep `followUp.selectedTestIds` with the returned Plan.
Follow that Execution with `kaijan_execution_get`. Never call
`kaijan_execution_start` again for this request.
Without an Execution, continue
with that Plan through execution and report the result for that Run.
A lost reply uses the recovery steps above.

For Replan after an Execution, call `kaijan_task_run_create` with its
`taskId`, `replanFromExecutionId` set to the original Execution ID, the
authorized Environment, updated objective and a fresh request ID. Omit
`setupRepositoryId` and `pullRequest`. A linked Task identifies its PR.
For an explicit selection, include the updated `sourceRevisions`. Once the Plan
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
If the completed Plan has an empty `tests` list, follow
[Preparation results](../review-report/SKILL.md#preparation-results) and stop.
Otherwise keep any failed preparation assertions separate from the tests
still to run. Stop here for a plan-only request. For an authorized
full run, continue without waiting for panel interaction and
start an Execution with the saved Tests covered by the caller’s request. Ask for a selection
when the choice falls outside that scope.

## Full PR setup reply

On admission or recovery, if the entire successful full PR test result
contains only `headline` and `action`, reply with those values verbatim,
once each on separate lines in that order. Add nothing, including a footer,
privacy confirmation, request details or quality. Stop without polling or retrying.
