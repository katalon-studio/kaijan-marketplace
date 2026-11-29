---
name: application-setup
description: Save the selected application source, original work item and optional target during Kaijan Setup.
---

# Save the selected application context

Use the selected project and original task in this conversation. Follow the
[shared Product MCP guidance](../../references/local-capabilities.md).
When Core offers `kaijan_environment_create` with `repositories`, use
[Configurations](../configurations/SKILL.md) to find or save the target and
link the selected connected repositories. For a Plan, pass the Environment ID
and the person's task to [Plan tests](../plan-tests/SKILL.md).

## Setup with Local tools

When `kaijan_app_config_prepare` is available, Setup saves source and task
context. A target is optional.

- Use `kaijan_app_config_list` for a possible saved configuration at the selected
  canonical source directory. For a new configuration, use
  `kaijan_app_config_prepare` with the source directory, revision selection, original
  `workItem` when supplied, optional target and stable `requestKey`.
- For a new target, send its `url` and `profileId` and omit `profileRevision`.
  Setup assigns that revision independently of the Test Environment revision.
- Default a new source selection to latest main and honor an explicit branch,
  PR ref or commit. Keep the resolved SHA. The host resolves the committed
  source without switching the checkout or executing it. An unavailable
  upstream cannot verify latest main. Record dirty source separately when a
  later task depends on it.
- Read the returned application and context IDs with `kaijan_app_config_get`.
  Use the saved source revision as `expectedRevision` in `kaijan_app_config_resolve`.
  If the saved target has `profileRevision`, pass that exact value as
  `expectedProfileRevision`. The returned configuration and readiness describe
  saved context. Keep pending or refused connections and their stated recovery
  explicit. Browser behavior is still unobserved.

The returned Setup and `application.contextId` values identify saved application
configuration. They are not Context Intake IDs and must not be passed as
`kaijan_plan_create.contextId`. Reuse the exact saved `application.workItem` text as
the original task, with relevant source from the saved revision.

Use that task as `testObjective`. Use the resolved Setup target to
find or save the Test Environment for the selected application under test.
Pass that environment ID to Plan.

Do not ask the person to repeat a task already saved.
If no original task is saved or supplied in chat, ask for that missing task.

A matching request recovers the original configuration. Use a new request
for a separately selected source or goal. Fresh Setup returns directly,
with no background job. Historical mapping records keep their original
state and are not resumed.

State what was saved or the concrete blocker. Continue the caller's selected
task when its own inputs and authority suffice. Independent analysis, planning
and testing can start without Setup when their inputs are already available.
