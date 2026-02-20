---
title: Contentful Integration
description: Connect Contentful for content retrieval and publishing workflows.
---

## Purpose

Use Contentful integration to read and update content models or entries used in assistant workflows.

## Required permissions

- Contentful OAuth/API credential path configured
- Environment-specific access to target spaces/environments

## Setup

1. Start Contentful connect flow.
2. Authenticate and authorize required scopes.
3. Select or validate target space/environment.
4. Run a read and (if required) write validation.

## Validation checks

- Entry/content type listing works
- Write attempts respect role restrictions
- Environment mismatch is clearly reported

## Rotation and revocation

- Rotate credentials during scheduled security windows.
- Validate publish and read paths after rotation.

Official docs: [https://www.contentful.com/developers/docs/references/authentication/](https://www.contentful.com/developers/docs/references/authentication/)
