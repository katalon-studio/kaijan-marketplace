# Kaijan for Codex — Staging

Version 2026.1227.94906 · source 9fce7a136cd6b365dc7741388886bec088ad1d1f · SHA-256 d4d9e1fc9f92aa90aced679c836147141cc0d6b46ae51f7ed02065f7ff1316c5

## Update Kaijan for Codex

For the Codex app or CLI, open Terminal on the same Mac and use the same Codex profile.
Run `codex plugin list --marketplace kaijan-codex-staging` and look for `kaijan@kaijan-codex-staging`.
If the installed version is older than **2026.1227.94906**, run these commands in order.
Keep Kaijan installed and stay signed in.

```sh
codex plugin marketplace upgrade kaijan-codex-staging
codex plugin add kaijan@kaijan-codex-staging
codex plugin list --marketplace kaijan-codex-staging
```

Check that the plugin is enabled and shows **2026.1227.94906**. Restart the Codex app if you use it.
In a new chat, ask Kaijan to confirm your account and Workspace.
If the CLI or plugin is missing, the version differs or Codex asks you to sign in again, contact your team.

## First install

Add https://github.com/katalon-studio/kaijan-marketplace with Git ref staging and no sparse paths. Install kaijan from kaijan-codex-staging. Confirm https://kaijan-app.staging.katalon.com before signing in.
