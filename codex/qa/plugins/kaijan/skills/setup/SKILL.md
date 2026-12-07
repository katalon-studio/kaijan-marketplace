---
name: setup
description: Set up Kaijan, check the signed-in workspace and prepare the selected application for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use ordinary chat for Setup.
Reuse the application, repository and testing goal the person already supplied.

Connect through the host’s OAuth sign-in for the installed Kaijan MCP server.
Call `loki_connection_status` with an empty object to check the account and
workspace. Install Kaijan Engine separately on the machine that will run
the tests. Use the start command from workspace onboarding. Select the Engine
profile that matches the plugin connection. For QA, set `KAIJAN_PROFILE=qa`.
Approve Engine in the same workspace.
Read saved Plans, Executions and screenshots through Core while the Engine is offline.

Use the [Configurations skill](../configurations/SKILL.md) to find or save
the selected Test Environment. If a needed repository is missing, check its
GitHub installation and repository selection in Kaijan. Summarize the saved
Environment in chat. If the person asked for a Plan, continue with the
[Plan tests skill](../plan-tests/SKILL.md) using that Environment and the
original objective. For a full Run, carry the same objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
