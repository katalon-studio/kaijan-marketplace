---
name: review-report
description: Reopen a saved Kaijan Plan or Run, read its result and inspect its original screenshots through Core.
---

# Read a Task’s saved Plan or Run

Use the signed-in organization that owns the record. Members can open a
saved Plan in the workspace and select Explore, Plan or Test. The Kaijan Engine can be offline.

If the person describes saved work without an ID, call `kaijan_plan_list`.
Use objectives and Environments to find candidate Tasks, then read their
Run histories. History summaries omit the Tests actually executed and the
schedule. Use `kaijan_execution_get` on candidate Execution IDs to check those
details. Exclude Executions that omitted the requested Test, even if their
Plan includes it. Apply "latest" only to the remaining matches. If a
requested detail is unavailable or the choice is still ambiguous, explain
what matches and ask before opening a panel.

- For a saved Task, open its `taskId` with `kaijan_task_history_get`. Choose the Run by its objective and ID. Read the selected Plan and its linked Executions.
- For a Plan, call `kaijan_plan_get` with the saved `planId`. If the response includes `plan.reportId`, pass only `reportId` to
  `kaijan_report_show` to open the panel or `kaijan_report_get` to read it in chat.
- For a saved report ID, call `kaijan_report_get` with `reportId`. If it returns
  an `executionId`, use that ID to check the per-Test assessment and saved artifacts.
- For an Execution, call `kaijan_execution_get` with its `executionId`. Open it with
  `kaijan_ui_show_report` using the same ID. To inspect a screenshot, list
  the Execution's artifacts with `kaijan_execution_read_artifact` and read the selected
  `artifactId` from that list.

Report the recorded outcome, expected and actual results, and available
evidence. Preserve incomplete and unavailable results. Reopening a report
uses the saved records without starting a new Plan, Run or assessment.
