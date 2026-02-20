---
title: Quickstart
description: Quick path for owners and admins to stand up and validate an AlphaAgent deployment.
---

## Owner quickstart checklist

1. Confirm your target release and compatibility in [Version Matrix](../versions/version-matrix.mdx).
2. Validate role assignments with [Roles & Permissions](../roles-permissions/roles-matrix.md).
3. Complete baseline [Dashboard setup](../dashboard/overview.md).
4. Configure required [Integrations](../integrations/overview.md).
5. Configure required [Channels](../channels/overview.md).
6. Validate team access and routing in [Team Management](../team-management/overview.md).
7. Confirm controls in [Security & Compliance](../security-compliance/controls.md).

## Managed vs self-hosted

- For managed AlphaAgent operations, use this documentation end-to-end.
- For self-hosting details and deploy internals, use AlphaClaw source and scripts in [`last-rev-llc/alphaclaw`](https://github.com/last-rev-llc/alphaclaw).

## Before enabling production traffic

- Validate CSRF and auth flow behavior for your adapter.
- Confirm all required integration credentials are present and least-privileged.
- Run a channel smoke test for each enabled route.
- Verify rollback steps in [Operations](../operations/deployment-lifecycle.md).
