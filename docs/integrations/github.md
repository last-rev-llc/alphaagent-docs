---
title: GitHub Integration
description: Connect GitHub for repository-aware workflows.
---

## Purpose

Use GitHub integration for repository context, PR/issue workflows, and source-driven operations.

## Required permissions

- Organization/repository access required for target repos
- Scope should be limited to required read/write behavior

## Setup

1. Start GitHub integration connect flow.
2. Approve requested scopes.
3. Select target org/repositories if prompted.
4. Save and run a validation query or action.

## Validation checks

- Can read repository metadata
- Can read or create issue/PR where expected
- Permission failures are explicit and actionable

## Rotation and revocation

- Revoke old tokens before replacing credentials.
- Re-test core actions after rotation.

Official docs: [https://docs.github.com/apps/oauth-apps](https://docs.github.com/apps/oauth-apps)
