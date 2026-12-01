---
name: review-report
description: Reopen a saved Kaijan Plan or Run, read its result and inspect its original screenshots through Core.
---

# Read a Task’s saved Plan or Run

Use the signed-in organization that owns the record. Members can open a
saved Plan in the workspace and select Explore, Plan or Test. The Kaijan Engine can be offline.

- For a saved Task, open its `taskId` with `kaijan_task_history_get`. Choose the Run by its objective and ID. Read its exact Plan attempt and the test executions linked to that Run.
- For a Plan, call `kaijan_plan_get` with the saved `planId`. To reopen a specific
  attempt, include its saved `attemptId` when Core accepts it. A read using
  only the Plan ID shows the latest attempt. Read the Tests from the selected attempt. If the response includes `plan.reportId`, pass only `reportId` to
  `kaijan_report_show` to open the panel or `kaijan_report_get` to read it in chat.
- For a test execution, call `kaijan_run_get` with its `executionId` as the tool’s `runId`. Open it with
  `kaijan_ui_show_report` using the same ID. To inspect a screenshot, list
  the Run's artifacts with `kaijan_run_read_artifact` and read the selected
  `artifactId` from that list.

Report the recorded outcome, expected and actual results, and available
evidence. Preserve incomplete and unavailable results. Reopening a report
uses the saved records without starting a new Plan, Run or assessment.

For a report saved only by an earlier Local MCP installation, reopen it
through the original installation and profile that hold the record. If that
store is unavailable, explain the gap.
