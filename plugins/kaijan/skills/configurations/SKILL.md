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
the selected Kaijan organization to check the GitHub connection and repository selection.

Use the returned Environment ID for planning. To save a browser login, run
the Engine's local Configuration save command with the Environment's `--id`,
`--revision 0`, a `--name` and its browser URL as `--application`. Supply
the selected local file with `--from-file` and private fields with
`--secret FIELD=VARIABLE`. Before updating an existing local login, use the
[Configuration read command](../../references/private-parameters.md#save-or-update-login-fields)
with that Environment ID to get the revision of the saved local Configuration.
