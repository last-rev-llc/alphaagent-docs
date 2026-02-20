---
title: Dashboard Sections Reference
description: Section-by-section operational guidance, role considerations, and setup prerequisites.
---

## How to use this page

Use this as an operator reference when enabling or troubleshooting dashboard sections.

## Core sections

| Section | Typical role access | Purpose | Key prerequisites |
|---|---|---|---|
| Overview | Owner, Admin, Member | Health and summary visibility | Auth configured, dashboard config loaded |
| Apps | Owner, Admin | Create and manage assistant apps | Base workspace initialized |
| Settings | Owner, Admin | Configure workspace/product behavior | Valid product/auth env setup |
| Integrations | Owner, Admin | Connect external services | OAuth/API credentials |
| Channels | Owner, Admin | Configure message routing channels | Gateway/routing dependencies enabled |
| Team | Owner, Admin (managed) | Team management and role actions | Management API enabled |
| Billing | Owner (managed) | Billing and subscription operations | Management API + billing backend |

## Error handling expectations

- `401`: session/auth issue, user should re-authenticate.
- `429`: mutations retried with backoff; avoid repeated manual retries.
- `5xx`: show user-safe error state and preserve actionable context.

## Change safety checklist

1. Confirm feature flag and backend route availability.
2. Confirm role impact (Owner/Admin/Member).
3. Test section flow in staging before production rollout.
4. Update docs if section behavior changes.
