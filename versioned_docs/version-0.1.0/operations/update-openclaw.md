---
title: Updating OpenClaw
description: Safe OpenClaw version update and rollback flow.
---

## Recommended flow

1. Check current deployed versions.
2. Build/deploy target OpenClaw version to staging first.
3. Validate functional and channel behavior.
4. Promote to production without rebuilding.
5. Roll back quickly if health checks fail.

## Why staged promotion matters

OpenClaw version changes can alter runtime behavior across integrations and channel handlers. Validate against the active docs version before rollout.

## Required docs updates

When OpenClaw version compatibility changes:

- Update [Version Matrix](../versions/version-matrix.mdx).
- Update impacted feature docs (integrations/channels/apps).
