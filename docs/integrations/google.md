---
title: Google Integration
description: Connect Google services for workspace and content workflows.
---

## Purpose

Use Google integration for Workspace-adjacent workflows that require authorized API access.

## Required permissions

- OAuth client configured for your environment
- Least privilege scopes aligned to enabled features

## Setup

1. Start Google connect flow from Integrations.
2. Complete OAuth consent and scope approval.
3. Confirm callback and connection success state.
4. Run a basic API-backed action.

## Validation checks

- Token exchange succeeds without callback errors
- Required service endpoints respond
- Scope mismatch errors are visible to operators

## Rotation and revocation

- Rotate client credentials according to policy.
- Validate redirect URIs after changes.

Official docs: [https://developers.google.com/identity/protocols/oauth2](https://developers.google.com/identity/protocols/oauth2)
