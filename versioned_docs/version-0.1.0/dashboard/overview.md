---
title: Dashboard Guide
description: How to operate the shared React dashboard safely across product modes.
---

## Scope

The dashboard is the primary user interface for AlphaAgent and AlphaClaw operations.

- **Owner/Admin:** full configuration and operational access based on feature availability
- **Member:** limited operational access based on role and enabled sections

## Lifecycle

1. User authenticates through configured adapter.
2. Dashboard fetches `/api/dashboard-config`.
3. Feature flags control visible sections and routes.
4. API client enforces auth/session handling, retries, and error behavior.

## Operational rules

- Treat dashboard feature visibility as configuration-driven, not hardcoded.
- Validate role permissions before enabling team workflows.
- For managed product behavior, confirm any proxy routes (`team`, `billing`) are enabled in backend config.

## Related docs

- [Dashboard Sections Reference](./sections-reference.md)
- [Roles & Permissions](../roles-permissions/roles-matrix.md)
- [Team Management](../team-management/overview.md)
