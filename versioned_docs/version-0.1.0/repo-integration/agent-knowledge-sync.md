---
title: Agent Knowledge Sync
description: How docs content is exported for in-instance bot retrieval.
---

## Goal

Allow provisioned instance bots to answer product workflow questions using a deterministic local docs bundle.

## Requirements

- Build an `agent-knowledge.json` artifact from docs content.
- Sync that artifact into provisioned instance workspaces during deployment/update.
- Use local bundle + local runtime facts for bot answers.
- Do not rely on live scraping from `docs.alpha-agent` at answer time.

## Bundle format

- `agent-knowledge/agent-knowledge.json`
- `agent-knowledge/VERSION.txt`

## Workflow

1. Update docs.
2. Run `npm run generate:agent-knowledge`.
3. Commit generated artifacts.
4. Use product deployment workflows to sync bundle to instances.
