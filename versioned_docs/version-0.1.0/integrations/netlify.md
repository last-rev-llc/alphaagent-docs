---
title: Netlify Integration
description: Connect Netlify for deploy and site operations workflows.
---

## Purpose

Use Netlify integration for deployment trigger, status, and site-management workflows.

## Required permissions

- Netlify OAuth/app authorization for target sites
- Scope for deploy operations where needed

## Setup

1. Start Netlify connect flow.
2. Authorize account/team/site access.
3. Validate selected site mapping.
4. Execute a test status check or deploy trigger.

## Validation checks

- Site list resolves for expected team
- Deploy status is retrievable
- Write/deploy operations are permission-gated

## Rotation and revocation

- Rotate credentials during platform maintenance windows.
- Re-check deploy triggers after rotation.

Official docs: [https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/](https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/)
