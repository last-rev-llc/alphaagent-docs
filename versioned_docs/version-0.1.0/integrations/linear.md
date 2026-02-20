---
title: Linear Integration
description: Connect Linear for issue tracking and team workflow operations.
---

## Purpose

Use Linear integration to read and manage issues, projects, and workflow metadata.

## Required permissions

- Linear OAuth app configured with callback URL
- Workspace-level authorization for required teams/projects

## Setup

1. Start Linear connect flow.
2. Authorize workspace access.
3. Confirm team/project visibility.
4. Validate by listing and updating a test issue.

## Validation checks

- Issue query works for intended teams
- Status updates reflect expected workflow rules
- Permissions errors are surfaced with clear remediation

## Rotation and revocation

- Re-authorize when tokens are rotated or app scopes change.
- Remove stale authorizations for former admins.

Official docs: [https://developers.linear.app/docs/oauth/authentication](https://developers.linear.app/docs/oauth/authentication)
