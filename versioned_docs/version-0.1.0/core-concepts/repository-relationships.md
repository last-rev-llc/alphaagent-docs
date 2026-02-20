---
title: Repository Relationships
description: Ownership boundaries and required sync behavior across docs and product repos.
---

## Canonical ownership

| Repository | Owns |
|---|---|
| `alphaagent-docs` | Human-readable docs, IA, navigation, role guidance, release notes, compatibility matrix |
| `alphaclaw` | Shared dashboard/backend behavior, deployment scripts, infra workflows |
| `alphaagent` | Managed product release packaging, deployment/runtime specifics |
| `openclaw` | Runtime assistant behavior and capabilities |

## Required sync contract

1. Feature changes in `alphaclaw` or `alphaagent` with user-visible impact require docs updates.
2. Claims in docs must map to behavior in source repos.
3. OpenClaw behavior statements must be verified against `openclaw` source.
4. Releases must not ship with unresolved docs-impact changes.

## Practical workflow

- Product PR marks whether docs are impacted.
- If impacted, open linked docs PR in `alphaagent-docs`.
- Merge docs updates before or with release branch promotion.
