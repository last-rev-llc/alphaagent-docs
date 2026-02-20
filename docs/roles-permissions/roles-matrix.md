---
title: Roles and Permissions
description: Owner, Admin, and Member capability matrix for AlphaAgent operations.
---

## Roles

- **Owner**: full account governance, security, billing, and release-level controls.
- **Admin**: day-to-day configuration and operations without ownership-level account controls.
- **Member**: scoped usage and interaction permissions.

## Capability matrix

| Capability | Owner | Admin | Member |
|---|---|---|---|
| View dashboard overview | Yes | Yes | Yes |
| Create/edit apps | Yes | Yes | Scoped/No (policy dependent) |
| Change org-level settings | Yes | Yes (limited by policy) | No |
| Connect integrations | Yes | Yes | No |
| Configure channels | Yes | Yes | No |
| Manage team roles | Yes | Yes (if delegated) | No |
| Access billing | Yes | No/limited | No |
| Trigger release-critical changes | Yes | Limited | No |

## Implementation note

Actual enforcement is defined by backend auth + route guards. Treat this matrix as operator guidance and validate against active release behavior.

## Operator checklist

1. Assign minimum required role.
2. Re-validate access after enabling new sections.
3. Audit role changes before major release operations.
