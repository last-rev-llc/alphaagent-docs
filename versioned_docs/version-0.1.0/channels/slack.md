---
title: Slack Channel Setup
description: Configure and validate Slack channel routing.
---

## Scope

Slack routing is a core channel path in shared product architecture.

## Prerequisites

- Valid Slack app credentials
- Routing and gateway dependencies enabled for your deployment
- Owner/Admin access

## Setup flow

1. Configure Slack app credentials in the correct secret/config path.
2. Authorize workspace access.
3. Register/validate callback routing.
4. Send test events and confirm dashboard visibility.

## Validation checklist

- OAuth completes successfully
- Event routing reaches expected handlers
- Channel actions are authorized and auditable
- Error cases are visible and recoverable

## Common failures

- Invalid callback URL
- Missing/expired app credentials
- Workspace permission mismatch
- Routing token misconfiguration
