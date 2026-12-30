# Kaijan for Codex — Staging

Version 2026.1230.113258 · source be4ffa4c0de41e03cb4ce1cffb014a098db6549d · SHA-256 f078ef64c7e4e4313a6e18920758a9b0abe85537e7faaa4ee2e7f3057a18b6d0

## Update Kaijan for Codex

For the Codex app or CLI, open Terminal on the same Mac and use the same Codex profile.
Run `codex plugin list --marketplace kaijan-codex-staging` and look for `kaijan@kaijan-codex-staging`.
If the installed version is older than **2026.1230.113258**, run these commands in order.
Keep Kaijan installed and stay signed in.

```sh
codex plugin marketplace upgrade kaijan-codex-staging
codex plugin add kaijan@kaijan-codex-staging
codex plugin list --marketplace kaijan-codex-staging
```

Check that the plugin is enabled and shows **2026.1230.113258**. Restart the Codex app if you use it.
In a new chat, ask Kaijan to confirm your account and Workspace.
If the CLI or plugin is missing, the version differs or Codex asks you to sign in again, contact your team.

## First install

Add https://github.com/katalon-studio/kaijan-marketplace with Git ref staging and no sparse paths. Install kaijan from kaijan-codex-staging. Confirm https://kaijan-app.staging.katalon.com before signing in.
