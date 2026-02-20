---
title: Deployment Lifecycle
description: Release and deployment lifecycle for staging and production.
---

## Standard lifecycle

1. Feature branch and PR workflow.
2. Merge into active release branch.
3. Staging deployment validation.
4. Ship release to production.

## Required controls

- Never commit directly to `main` for product changes.
- Use release automation scripts and semver.
- Validate docs-impact status before shipping.

## Staging validation checklist

- Auth flow in target product mode
- Dashboard section coverage for affected paths
- Integration and channel smoke tests
- Rollback procedure validated

## Production readiness criteria

- Staging validated
- Docs updates merged
- Version matrix updated
