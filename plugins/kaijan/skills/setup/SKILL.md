---
name: setup
description: Set up Kaijan, check the signed-in workspace and prepare the selected application for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use ordinary chat for Setup.
Reuse the application, repository and testing goal the person already supplied.

Connect through the host’s OAuth sign-in for the installed Kaijan MCP server.
Call `loki_connection_status` to identify the service and workspace.
For new testing work, call `kaijan_engine_list` for that connection.
Use the person's Engine choice. When they have not chosen one, use the
single online Engine if there is one. Show the names and states when
there are several Engines, and ask which can open the target if several
are online. Keep the selected `engineId` with the testing request.

If the chosen or only approved Engine is offline, name it and give the
matching start instructions. If several Engines are all offline, ask
which one to start. If no Engine is listed, name the current workspace and ask the
person to compare it with the workspace printed by their Engine. Let the
person choose where the Task belongs. If they choose another workspace, use
the host sign-in for that workspace and recheck the Environments and Engines.
If the Task stays here and an Engine is already running, give the workspace
switch command in the [connection guide](references/provider-setup.md).
For a first Engine, use the installation and start instructions from workspace
onboarding. Keep the original testing objective through either path.

Read saved Plans, Executions and screenshots through Core while the Engine is offline.

Use the [Configurations skill](../configurations/SKILL.md) to find or save
the selected Test Environment. If a needed repository is missing, check its
GitHub installation and repository selection in Kaijan. Summarize the saved
Environment in chat. If the person asked for a Plan, continue with the
[Plan tests skill](../plan-tests/SKILL.md) using that Environment and the
original objective. For a full Run, carry the same objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
