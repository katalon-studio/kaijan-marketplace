---
name: configurations
description: Find or update the organization's Test Environments, their application targets and their linked GitHub repositories.
---

# Test Environments

Use `kaijan_environment_list` to find an existing Environment. Read it with
`kaijan_environment_get` to see its target, linked repositories and App Model.
The app model distinguishes what Explorer saw in this Environment from what a
repository scan found in source.

To create an Environment, pass its name and target to `kaijan_environment_create`.
Use `target.initialURL` for a browser or `target.app` for a Mac app bundle ID.
Include any connected repositories the person selected in `repositories`.
To edit it, use `kaijan_environment_update` with its saved `environmentId`
and the requested `changes`. Use `addRepositories` and `removeRepositories`
to change the links. If a repository is unavailable, open **Repositories** in
the selected Kaijan workspace to check the GitHub connection and repository selection.

Use the returned Environment ID for planning. To save a browser login, run
the Engine's local Configuration save command with the Environment's `--id`,
`--revision 0`, a `--name` and its browser URL as `--application`. Supply
the selected local file with `--from-file` and private fields with
`--secret FIELD=VARIABLE`. Before updating an existing local login, use the
[Configuration read command](../../references/private-parameters.md#save-or-update-either-login)
with that Environment ID to get the revision of the saved local Configuration.

## Select local Test Data

On the execution machine, use `kaijan-engine test-data list` to find saved
applications. For a bundled Engine, use the full path to its `bin/kaijan-engine`
executable. Use `test-data list APPLICATION_ID` to find data sets
by name and ID. For a new application use `test-data add-application NAME`.
To save ordinary Test Data, read JSON from the local file the person selected
with `kaijan-engine test-data save APPLICATION_ID NAME < JSON_FILE`.
For an update, put the existing Test Data ID before `< JSON_FILE`. Use the
returned ID in the cloud Plan. Browser login credentials belong in the local
Configuration.
