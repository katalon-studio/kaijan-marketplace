---
name: review-report
description: Check the status of a saved Kaijan Task, Run, Plan or Execution. Explain what is waiting and whether it can be stopped. Reopen saved reports and inspect screenshots.
---

# Read a saved Plan or Execution

Use the signed-in organization that owns the record. Members can open a
saved Plan in the organization and select Explore, Plan or Test. The Kaijan Engine can be offline.

For a Run ID, match `runId` in `kaijan_plan_list`. Open that `taskId`
with `kaijan_task_history_get` and find the same Run. Read the requested
Executions by their own IDs, even if they used an earlier Plan.
If no Run matches, an older Run reference may identify an
Execution. Confirm its ID and parents with the Execution reader.

Task history and the top-level `createdAt` in `kaijan_report_get` date the
creation of the underlying Plan or Execution. Label the time **Plan created**
or **Execution created** and give the current state separately. Neither
timestamp dates report generation or a state change. An Execution can stay
queued past its requested start (`scheduledFor`). Leave report generation,
actual start and completion times unknown unless the records you read date
those events.

Use `metrics` from `kaijan_execution_get` even when a stopped Execution
has no report. Count the same Execution only once. A missing stage has no
saved receipts for that stage. Unconfirmed delivery means more receipts
could be missing. `unknownCalls` counts only saved calls without a price.

When metrics are available, summarize time, cost, price basis and
token counts by provider and model. Label incomplete costs and report only
the known subtotal. Keep the saved stop or timeout reason. Omit unavailable
metrics and coding agent usage. Count a reused Plan once across Executions.

A Plan report describes the proposed Tests. Its empty results do not establish
whether the Tests ran. To check, list Executions for the saved `planId`. If
the Plan ID is unavailable, limit the answer to what the report contains.

If the person describes saved work without an ID, call `kaijan_plan_list`.
Use objectives and Environments to find candidate Tasks, then read their
Run histories. Read the saved schedule from the Execution when it matters.
Exclude Executions that omitted the requested Test, even if their
Plan includes it. Apply "latest" only to the remaining matches. If a
requested detail is unavailable or the choice is still ambiguous, explain
what matches and ask before opening a panel.

To identify the Tests selected for an Execution, list Executions for its
saved Plan and match the exact `executionId`. Match the row's selected `testIds`
to the Test names in the Plan, even if the Execution has no final report.

For every Execution, distinguish the selected Tests and planned steps from
observed work. Describe only the actions and outcomes supported by that
Execution's saved results or artifacts. A gap in the record leaves progress
unknown. The last recorded action alone cannot establish where testing
stopped. If only selection is recorded, whether the Test started is unknown.

For waiting work, report the saved ID, state, recorded reason and time zone.
Check Task history to distinguish Plan preparation from an Execution.
Cloud Stop applies only to an Execution. Its `canStop` field describes the
caller's Stop control. Leave other controls unknown unless separately
confirmed. A status question authorizes reads only.

Keep each distinct `executionId` and its evidence. Reopen saved work by ID.
Only the original owner in the same organization can recover an uncertain
Start by repeating its request ID and arguments, even after completion.
Leave the reason for separate Executions unknown unless recorded.

Use the selected Execution's per-Test assessment for each Test verdict.
When Execution Get returns a `reportId`, read it with `kaijan_report_get`
unless you already have that report. Give an overall verdict only from
the Execution report's `testVerdict`.
If unavailable, name the Test that received each verdict and leave the
overall verdict unknown, even when every selected Test passed. If the
values differ, report their scopes and leave the cause unknown unless recorded.

For a repair follow-up, read `followUp` from the report or
`kaijan_execution_get`. The top-level `executionId` identifies this attempt.
Open `followUp.executionId` separately for the earlier result. Keep both
links and report the action and Environment. Compare the Tests with evidence
to `selectedTestIds` and the Plan's `total`. Label a passing `subset` with
its count. Never count historical passes toward this attempt or treat an
`all` selection as proof that all Tests ran.

`expectedTargetCommit` identifies the intended revision.
`observedTargetCommit` records what the host saw before Start. State any
difference and attribute time-of-test build evidence separately. When that
evidence is missing, say which build ran remains unverified. Never fill the
gap from the Environment revision, another Execution or the current preview.
Preserve a blocked attempt's reason even if it has no report.

List its saved artifacts before saying whether screenshots are available.
Follow `nextOffset` for more screenshots. `omittedArtifacts` counts files
excluded from the screenshot catalog. Their types and availability are unknown.
Session cleanup and trace retention are separate from screenshot storage.
If a lookup fails, say what remains unknown.

- For a saved Task, open its `taskId` with `kaijan_task_history_get`. Choose the Run by its objective and ID. Read the selected Plan and its linked Executions.
- For a Plan, call `kaijan_plan_get` with the saved `planId`. If the response includes `plan.reportId`, pass only `reportId` to
  `kaijan_report_show` to open the panel or `kaijan_report_get` to read it in chat.
- For a saved report ID, call `kaijan_report_get` with `reportId`. If it returns
  an `executionId`, use that ID to check the per-Test assessment and saved artifacts.
- For an Execution, call `kaijan_execution_get` with its `executionId`. Open it with
  `kaijan_ui_show_report` using the same ID. To inspect a screenshot, list
  the Execution's artifacts with `kaijan_execution_read_artifact` and read the selected
  `artifactId` from that list. Use Task history for the Execution's creation
  time. The creation time in an artifact response belongs to the evidence
  manifest. Date an individual screenshot only from its capture timestamp.

Report the recorded outcome, expected and actual results, and available
evidence. Preserve incomplete and unavailable results. Reopening a report
uses the saved records without creating a Plan or starting an Execution or assessment.
