---
title: Security and Compliance Controls
description: Security controls currently implemented across deployment, auth, and runtime operations.
---

## Security posture summary

The platform applies defense-in-depth controls across auth, transport, secrets, infrastructure, and runtime boundaries.

## Implemented controls

- No inbound ports on EC2 instances (SSM Session Manager access model)
- Secrets delivered at runtime via IAM role + controlled assembly path
- CSRF protection and mutation rate limiting on backend routes
- Strict cookie behavior (`SameSite=Strict`) and auth adapter-specific session handling
- Gateway bound to loopback for local-only access
- Container hardening: read-only rootfs, no-new-privileges, capability drop all, tmpfs
- Security headers in portal flows (CSP, X-Frame-Options, X-Content-Type-Options, HSTS)

## Compliance-oriented operating practices

- Least privilege for IAM and integration credentials
- Credential rotation and revocation procedures
- Release workflow gating and staging validation before production
- Documented rollback paths for operational changes

## Change control expectations

- Security-impacting changes require explicit review.
- Docs updates must accompany meaningful control changes.
- Claims on this page must map to implemented behavior in source repositories.
