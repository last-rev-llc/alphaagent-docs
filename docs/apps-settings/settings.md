---
title: Settings
description: Environment and workspace settings for reliable operations.
---

## Who can do this

- Owner: Yes
- Admin: Yes (subject to policy)
- Member: No

## Settings categories

- Workspace identity and defaults
- Product mode/auth configuration
- Feature flags and section availability
- Operational and security guardrail settings

## Safe update procedure

1. Confirm intended scope (environment, team, app).
2. Snapshot current values.
3. Apply minimal change.
4. Test critical paths (auth, integrations, channels).
5. Record change and reason.

## High-risk settings

Treat changes to auth adapter, session/JWT secrets, and routing dependencies as release-level changes requiring staging validation.
