# Kaijan for Codex — Staging

Version 2026.1229.83409 · source 634a78dc436dce1fe98d38fb5e436e868d2f1efe · SHA-256 e88b4a46408af73b6abc05a7126fe03b2deb53ccc4cfac411a1ee6965e65092c

## Update Kaijan for Codex

For the Codex app or CLI, open Terminal on the same Mac and use the same Codex profile.
Run `codex plugin list --marketplace kaijan-codex-staging` and look for `kaijan@kaijan-codex-staging`.
If the installed version is older than **2026.1229.83409**, run these commands in order.
Keep Kaijan installed and stay signed in.

```sh
codex plugin marketplace upgrade kaijan-codex-staging
codex plugin add kaijan@kaijan-codex-staging
codex plugin list --marketplace kaijan-codex-staging
```

Check that the plugin is enabled and shows **2026.1229.83409**. Restart the Codex app if you use it.
In a new chat, ask Kaijan to confirm your account and Workspace.
If the CLI or plugin is missing, the version differs or Codex asks you to sign in again, contact your team.

## First install

Add https://github.com/katalon-studio/kaijan-marketplace with Git ref staging and no sparse paths. Install kaijan from kaijan-codex-staging. Confirm https://kaijan-app.staging.katalon.com before signing in.
