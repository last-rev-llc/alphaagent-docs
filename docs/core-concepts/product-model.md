---
title: Product Model
description: How AlphaAgent, AlphaClaw, and OpenClaw map to auth, deployment, and account boundaries.
---

## Three product modes

| Product | Auth | Deploy Model | Account |
|---|---|---|---|
| AlphaClaw (internal) | Slack OAuth -> JWT | Bare metal / Docker | LastRev |
| AlphaAgent (managed) | Auth0 -> HMAC session | Docker (multi-tenant) | AnswerAI |
| Open Source | GitHub OAuth -> JWT | Docker | User account |

## Shared architecture

- A single dashboard codebase supports all product modes.
- Behavior is controlled by runtime configuration (`PRODUCT`, `AUTH_ADAPTER`, feature flags).
- The integration portal and backend routes are shared and gated by environment.

## Why this matters for docs

A single documentation site is used to avoid drift in shared components while still documenting mode-specific behavior through:

- Role labels
- Product scope callouts
- Compatibility/version matrix

## Authoritative code locations

- Shared dashboard/backend/deployment scripts: [`last-rev-llc/alphaclaw`](https://github.com/last-rev-llc/alphaclaw)
- Managed packaging/deployment specifics: [`last-rev-llc/alphaagent`](https://github.com/last-rev-llc/alphaagent)
- Runtime assistant behavior: [`openclaw/openclaw`](https://github.com/openclaw/openclaw)
