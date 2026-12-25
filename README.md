# Kaijan for Codex — Staging

Version 2026.1225.101411 · source 6802b9376d9478c3e8e1fb4f2d0020f56d4b7b96 · SHA-256 e1b79f3926815b68d5897f124663710d8086a4c52fdec06714287b5a7ee0ed65

## Update Kaijan for Codex

For the Codex app or CLI, open Terminal on the same Mac and use the same Codex profile.
Run `codex plugin list --marketplace kaijan-codex-staging` and look for `kaijan@kaijan-codex-staging`.
If the installed version is older than **2026.1225.101411**, run these commands in order.
Keep Kaijan installed and stay signed in.

```sh
codex plugin marketplace upgrade kaijan-codex-staging
codex plugin add kaijan@kaijan-codex-staging
codex plugin list --marketplace kaijan-codex-staging
```

Check that the plugin is enabled and shows **2026.1225.101411**. Restart the Codex app if you use it.
In a new chat, ask Kaijan to confirm your account and Workspace.
If the CLI or plugin is missing, the version differs or Codex asks you to sign in again, contact your team.

## First install

Add https://github.com/katalon-studio/kaijan-marketplace with Git ref staging and no sparse paths. Install kaijan from kaijan-codex-staging. Confirm https://kaijan-app.staging.katalon.com before signing in.
