---
name: configurations
description: Find or update the organization's Test Environments, their application targets and their linked GitHub repositories.
---

# Test Environments

Use `kaijan_environment_list` to find an existing Environment. Read it with
`kaijan_environment_get` to see its target, linked repositories and App Model.
The map distinguishes what Explorer saw in this Environment from what a
repository scan found in source.

To create an Environment, pass its name and target to `kaijan_environment_create`.
Use `target.initialURL` for a browser or `target.app` for a Mac app bundle ID.
Include any connected repositories the person selected in `repositories`.
To edit it, use `kaijan_environment_update` with its saved `environmentId`
and the requested `changes`. Use `addRepositories` and `removeRepositories`
to change the links. If a repository is unavailable, check the GitHub connection
and repository selection on Kaijan’s Configuration page.

Use the returned Environment ID for planning. To save a browser login, run
the Client's local Configuration save command with the Environment's `--id`,
`--revision 0`, a `--name` and its browser URL as `--application`. Supply
the selected local file with `--from-file` and private fields with
`--secret FIELD=VARIABLE`. Later edits use the current local revision.
