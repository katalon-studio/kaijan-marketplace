---
name: configurations
description: Find or update Test Environments, application targets and linked GitHub repositories. Guide variable and test account edits in Insight.
---

# Test Environments

Use `kaijan_environment_list` to find an existing Environment. Read it with
`kaijan_environment_get` to see its target, linked repositories and App Model.
The app model distinguishes what Explorer saw in this Environment from what a
repository scan found in source.

To create an Environment, pass its name and target to `kaijan_environment_create`.
For a browser, supply `target.initialURL` and the selected test driver's `driverId`.
For a Mac app, supply the bundle ID in `target.app`.
Include every selected connected repository in `repositories` by its full
`owner/repository` name.

## Edit a saved Environment

Match the selected Environment by its saved ID. If the choice is ambiguous,
ask which one to edit. Show its saved name and E number (`environmentNumber`)
when available. Never infer a number from the list order.

Use `kaijan_environment_update` with that `environmentId` and only the requested
`changes` to the name, target or repository links. For a browser address change,
set `changes.target.initialURL`. Put missing selections in
`changes.addRepositories` and use `changes.removeRepositories` only for
links the person asked to remove. Keep other links intact.

After creating or updating links, check the returned `environment.repositories`
against the requested changes. Confirm the saved links by full name and
point out any missing selections. If a
repository is unavailable, open **Repositories** in the selected Kaijan
organization to check the GitHub connection and repository selection.
Use the returned Environment ID for planning.

The plugin cannot edit saved variables or test accounts. Direct the person
to **Insight → Settings → Environments** in the same organization and tell
them which Environment to open by E number and name, or by name if unnumbered.

- For a **Text** or **Password** variable, expand **Variables**, choose **Edit**
  on its row, enter the replacement and choose **Save changes**.
- For a browser test account, edit **Test account for the application** and
  choose **Save**. Leave Password blank to keep the saved password.

Keep private values out of chat. Do not suggest a local Configuration for
these edits. Report any changes still needed in Insight separately from
changes the plugin saved.

## Local browser sessions

Only for a separate local browser login, follow the
[test driver's Configuration guide](../../references/private-parameters.md).
Local commands cannot read or change the saved Environment’s variables or test account.
