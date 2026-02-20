---
title: Troubleshooting
description: Common operator failures and fast remediation guidance.
---

## Authentication failures

Symptoms:

- Repeated `401`
- OAuth callback failures

Checks:

1. Verify `AUTH_ADAPTER` and product mode configuration.
2. Validate callback URLs and secrets.
3. Confirm session/JWT secret values are present and valid.

## Dashboard section missing

Symptoms:

- Expected section not visible

Checks:

1. Verify `/api/dashboard-config` response.
2. Confirm feature flags and backend route enablement.
3. Validate role permissions.

## Integration connection fails

Symptoms:

- OAuth or API key flow does not complete

Checks:

1. Confirm integration credentials and scopes.
2. Confirm callback configuration.
3. Re-test with minimal required permission set.

## Channel routing failures

Symptoms:

- Events/messages not arriving

Checks:

1. Validate gateway/routing token config.
2. Confirm channel-specific callback configuration.
3. Send known test payload and inspect logs.
