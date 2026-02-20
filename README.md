# alphaagent-docs

Public documentation site for AlphaAgent at `docs.alpha-agent`.

## Scope

This repository documents:

- AlphaAgent product usage and operations
- AlphaClaw deployment references (linked to source)
- OpenClaw compatibility and runtime-related guidance (linked to source)

Related repositories:

- <https://github.com/last-rev-llc/alphaagent>
- <https://github.com/last-rev-llc/alphaclaw>
- <https://github.com/openclaw/openclaw>

## Local development

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

## Versioning

Cut a docs version when shipping an AlphaAgent release:

```bash
npm run docs:version:cut -- 1.2.3
```

Then update `src/data/version-matrix.json` and commit.

## Agent knowledge bundle

Generate local knowledge artifacts consumed by provisioned instance bots:

```bash
npm run generate:agent-knowledge
```

Artifacts:

- `agent-knowledge/agent-knowledge.json`
- `agent-knowledge/VERSION.txt`

## Governance

See:

- `docs/repo-integration/docs-impact-policy.md`
- `docs/repo-integration/agent-knowledge-sync.md`
- `REQUIREMENTS.md`
