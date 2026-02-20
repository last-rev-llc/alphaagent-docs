# AlphaAgent Public Docs Site Requirements

## 1. Purpose

Create a public documentation site for AlphaAgent at `docs.alpha-agent` that:

- Provides complete product documentation for setup, usage, and administration.
- Includes role-aware guidance (Owner, Admin, Member).
- Covers dashboard usage, app creation/settings, integrations, and channels.
- Documents security and compliance posture.
- Shows versioned docs mapped to both AlphaAgent and AlphaClaw/OpenClaw versions.
- Acts as a trusted knowledge source for in-instance OpenClaw bots (via synced local docs bundle, not live scraping of public docs).

## 2. Repositories and Source-of-Truth Boundaries

### 2.1 New docs repository

- Repository name: `alphaagent-docs`
- Location: `~/Github/alphaagent-docs`
- Hosting target: `docs.alpha-agent`
- Visibility: public

### 2.2 Existing product repositories

- `alphaclaw` (source of truth for deploy scripts, dashboard source, OSS workflows)
- `alphaagent` (managed product deployment/runtime)
- `openclaw` (core assistant runtime capabilities)

### 2.3 Source-of-truth policy

- Product behavior truth: `alphaclaw`, `alphaagent`, `openclaw`
- Human-readable product guidance truth: `alphaagent-docs`
- Instance-specific runtime truth: local instance config/state and bot runtime context

Docs must not invent behavior that is not reflected in product repos.

## 3. Audience and Access Model

- Public docs only (no customer-private pages).
- All customers can access all documentation.
- Content must be role-aware (Owner/Admin/Member) and product-scope aware (AlphaAgent vs AlphaClaw references).
- AlphaClaw/open-source references should link to GitHub where canonical.

## 4. Documentation Platform Requirements

Recommended: Docusaurus with MDX and built-in versioning.

Minimum platform capabilities:

- Static public docs generation
- Full-text search support
- Versioned docs
- Frontmatter metadata for role/scope tags
- Easy CI/CD deployment
- Strong docs sidebar/nav organization

## 5. Information Architecture

Top-level sections:

1. Getting Started
2. Core Concepts
3. Dashboard Guide
4. Roles & Permissions
5. Integrations
6. Apps & Settings
7. Channels
8. Team Management
9. Security & Compliance
10. Operations
11. Version Matrix
12. FAQ / Troubleshooting

### 5.1 Required role-aware behavior

Every operational page must clearly identify:

- Who can perform the action (Owner/Admin/Member)
- Any managed-only constraints
- Prerequisites and side effects

## 6. Content Requirements

## 6.1 Dashboard documentation

Must cover:

- Section-by-section walkthrough of the dashboard
- Feature gating behavior where applicable
- Setup and management flows for each supported section
- Common errors and recovery steps

## 6.2 Integrations documentation

For each integration:

- What it does
- Required permissions/scopes
- How to connect and validate
- How to rotate/revoke credentials
- Troubleshooting
- Link to official third-party docs

Content strategy: hybrid

- Generated structured metadata from code where available
- Human-authored explanation and operational caveats

## 6.3 Apps and settings documentation

Must include:

- App creation lifecycle
- Configuration options and defaults
- Team-level vs user-level settings
- Safe change and rollback guidance

## 6.4 Channels documentation

For each channel:

- Setup prerequisites
- Enablement flow
- Routing and behavior model
- Testing and verification
- Common failure scenarios

## 6.5 Security and compliance documentation

Must include current controls at a high-confidence level, including:

- Authentication model(s)
- Session and CSRF protections
- Secrets handling model
- Deployment/network hardening controls
- Auditability and operational safeguards

All claims must map to concrete implementation in product repos.

## 7. Versioning Requirements

## 7.1 Version model

- Primary docs versions are tied to AlphaAgent releases.
- Each docs version must include an explicit compatibility mapping for:
  - AlphaAgent version
  - AlphaClaw/OpenClaw version(s) used in that release context

## 7.2 Version matrix

Provide a canonical page/table showing:

- AlphaAgent release
- Compatible AlphaClaw/OpenClaw version(s)
- Release date
- Notes on breaking changes or migration steps

## 7.3 "Find my version" guidance

Include a short guide to help users identify their instance version and open the matching docs version.

## 8. Bot Knowledge Sync Requirements (No public-site runtime dependency)

Goal: bots in provisioned instances should understand AlphaAgent/AlphaClaw/OpenClaw workflows from curated docs content.

Requirements:

- Generate a curated machine-readable docs bundle from `alphaagent-docs` for each docs release.
- Sync bundle into provisioned instance workspace during deploy/update workflows.
- Bot retrieval should prioritize local synced docs + local runtime facts.
- Bot must not depend on crawling/querying public docs site at answer time.

Suggested artifacts:

- `agent-knowledge.json` (structured summary)
- `agent-knowledge/*.md` (short topical docs chunks)
- Version metadata included in bundle

## 9. Cross-Repo CI and Governance Requirements

## 9.1 Docs-impact checks in product repos

In `alphaclaw` and `alphaagent`, PRs touching docs-impact paths must satisfy one of:

- Linked docs PR in `alphaagent-docs`, or
- Explicit `docs-not-required` label with a reason

Docs-impact paths include at minimum:

- `packages/dashboard/**`
- `dashboard/**`
- `portal/**`
- auth/integration/channel logic
- deploy/operations scripts
- role/permissions logic

## 9.2 Release gating

Release workflow must block shipping when docs-impact checks are unresolved.

## 9.3 Ownership

- Docs approver/owner: Brad (initially)
- Add CODEOWNERS rules in `alphaagent-docs` for required review on key sections

## 10. Non-Goals and Constraints

- No private customer-specific documentation pages.
- No day-one analytics requirement.
- No runtime personalization engine required in public docs UI.
- No unsupported claims about OpenClaw capabilities; always map to `openclaw` source.

## 11. Initial Deliverables (Phase 1)

1. New public docs repo scaffold
2. IA and navigation shell
3. MVP content pages for:
   - Dashboard
   - Roles & Permissions
   - Integrations
   - Apps & Settings
   - Channels
   - Security & Compliance
   - Version Matrix
4. CI pipeline for docs build and link checks
5. Cross-repo docs-impact policy documentation

## 12. Acceptance Criteria

- Docs site is publicly accessible at `docs.alpha-agent`.
- Content is clearly role-aware and operationally actionable.
- Versioned docs are enabled and include AlphaAgent ↔ AlphaClaw/OpenClaw mapping.
- At least one release cycle validates docs-impact gating across repos.
- A bot knowledge bundle can be generated from docs and synced to instances.

## 13. Open Decisions

1. Final docs stack choice (Docusaurus vs alternatives)
2. Exact DNS/hosting platform for `docs.alpha-agent`
3. Required cadence for docs version cut (every release vs selected releases)
4. Exact format/schema for `agent-knowledge.json`
5. Final list of integrations/channels to document in MVP

