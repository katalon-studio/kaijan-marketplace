---
name: setup
description: Set up Kaijan in Codex, check the signed-in workspace and prepare the selected application for testing.
---

# Set up Kaijan

Welcome a first-time user briefly in English. Use ordinary chat for Setup.
Reuse the application, repository and testing goal the person already supplied.

Connect through Codex's OAuth sign-in for the installed Kaijan MCP server.
Call `loki_connection_status` with an empty object to check the account and
workspace. On the execution machine, start the installed `kaijan-engine` command
and approve it in the same workspace. For a bundled Engine, use the full path
to `bin/kaijan-engine` inside its installation. Saved Plans, Runs and
screenshots can be read through Core while the Engine is offline.

Use the [Configurations skill](../configurations/SKILL.md) to find or save
the selected Test Environment. If a needed repository is missing, check its
GitHub installation and repository selection in Kaijan. Summarize the saved
Environment in chat. If the person asked for a Plan, continue with the
[Plan tests skill](../plan-tests/SKILL.md) using that Environment and the
original objective. For a full Run, carry the same objective through Explore, Plan and Test.

For a disconnect request, follow the [sign-in guide](references/provider-setup.md)
for the connection the person selected.
