---
title: Integrations Overview
description: Integration architecture, setup workflow, and operational guardrails.
---

## Integration model

Integrations are configured through the dashboard and integration portal flows. The portal handles OAuth/API key flows and stores routing and token metadata according to active environment settings.

## Supported integration docs in this site

- [GitHub](./github.md)
- [Google](./google.md)
- [Atlassian](./atlassian.md)
- [Linear](./linear.md)
- [Contentful](./contentful.md)
- [Netlify](./netlify.md)

## Standard setup workflow

1. Confirm role permission (Owner/Admin).
2. Open integration configuration flow.
3. Authorize with least privilege scopes.
4. Save and validate connection with a real API action.
5. Record owner for credential lifecycle and rotation.

## Credential handling requirements

- Never embed credentials in source control.
- Use documented secret storage/assembly flows.
- Prefer short-lived tokens where possible.
- Rotate and revoke credentials during offboarding or incident response.

## Documentation pattern

Each integration page includes:

- Purpose and use cases
- Required scopes/permissions
- Setup steps
- Validation checks
- Rotation/revocation notes
- Link to official vendor docs

## Generated + authored hybrid content

Structured metadata can be generated from source repos, but operational caveats and role guidance must remain human-authored in this repo.
