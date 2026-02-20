---
title: Atlassian Integration
description: Connect Atlassian services for Jira/Confluence workflows.
---

## Purpose

Use Atlassian integration for Jira and Confluence automation, lookup, and workflow actions.

## Required permissions

- Atlassian OAuth app setup with proper redirect/callback
- Product-specific scopes for Jira/Confluence actions

## Setup

1. Start Atlassian connect flow.
2. Authenticate and approve scopes.
3. Confirm target site/tenant permissions.
4. Validate with a sample Jira or Confluence action.

## Validation checks

- Site discovery works
- Read operations succeed for expected projects/spaces
- Write operations fail safely when unauthorized

## Rotation and revocation

- Revoke compromised tokens immediately.
- Re-run read/write verification after credential changes.

Official docs: [https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/)
