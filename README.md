# Kaijan marketplace

Public distribution packages for Kaijan plugins and integrations. Source history,
credentials and private verification reports stay outside this repository.

## Install

| Platform | Status | Location |
| --- | --- | --- |
| Codex | Available packages are listed in its marketplace | [codex](codex/) |
| Kiro | Reserved; no installable package yet | [kiro](kiro/) |

Codex desktop: open Plugins → Add → Add a marketplace. Set Source to
https://github.com/katalon-studio/kaijan-marketplace. Set Git ref to `main` and leave
Sparse paths empty. Add the marketplace, then install Kaijan under
Kaijan for Codex — Production. The root catalog lists only Production and points
to the same package as `codex/production`; it does not copy the runtime.
There is no marketplace catalog at `codex/`.

For terminal use, follow the [Codex CLI quickstart](codex/README.md#codex-cli).

Workspace admin: Import marketplace from https://github.com/katalon-studio/kaijan-marketplace,
Path `codex/qa` for QA or `codex/production` for Production, ref `main`.
Each path lists only its own environment. Set workspace access policies after import.
Each member connects their own Kaijan account. Public installation does not grant
service access. QA is a preview environment. Follow [Start Codex with QA](codex/README.md#start-codex-with-qa)
for the QA installation.

## Releases and updates

`main` holds the canonical packages. The QA branch mirrors the QA catalog
for native Codex updates. [catalog.json](catalog.json) lists current versions
and source identities. Immutable snapshot tags retain each published profile.
Historical release assets remain available for older versions.

Install from main to follow updates. Fixed tags and commits pin a version.
Workspace synchronization and desktop refresh follow the host's own behavior.
Manual Codex refresh is distinct from unattended team synchronization.

## Add a platform or plugin

Each platform owns its format, manifest and installer checks. Add its adapter and
verify installation before advertising it here. Never place a Codex package in a
Kiro catalog and assume compatibility. QA and Production have separate
installation identities. Publishing either profile updates only its own package.
