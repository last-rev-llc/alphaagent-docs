---
title: Docs Impact Policy
description: Cross-repo policy for keeping docs aligned with product changes.
---

## Policy

Any user-visible or operator-visible change in `alphaclaw` or `alphaagent` must include:

- A linked docs PR in `alphaagent-docs`, or
- A `docs-not-required` label with explicit reasoning

## Minimum docs-impact path map

- `packages/dashboard/**`
- `dashboard/**`
- `portal/**`
- Integration/channel/auth logic
- Deployment and operations scripts
- Role/permissions behavior

## Release gating

Releases must be blocked if docs-impact checks are unresolved.

## Ownership

Docs approval owner: Brad (initial).
