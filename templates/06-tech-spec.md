---
title: Tech Spec
---

# Technical Specification

> **Pipeline**: Step 7 of 9\
> **Purpose**: Define how the product will be built — architecture, data model, integrations, and approach.\
> **Debate required**: Tech Lead, PM

---

## Overview

**Project**: [Name]
**Author**: Tech Lead
**Status**: Draft / In Review / Approved
**PRD reference**: `05-prd.md`
**Last updated**: [date]

---

## Technical Summary

[2–3 sentences describing the technical approach in plain English. A non-technical stakeholder should be able to understand this.]

---

## Architecture

### System Diagram

```
[Describe or ASCII-art the system architecture]

e.g.:

[Browser] → [Next.js frontend] → [API layer] → [Database]
                                      ↓
                               [External APIs]
```

### Components

| Component | Technology | Purpose |
|---|---|---|
| Frontend | [e.g. Next.js, React] | [User interface] |
| API | [e.g. Node.js, FastAPI] | [Business logic] |
| Database | [e.g. PostgreSQL, SQLite] | [Data persistence] |
| Auth | [e.g. Clerk, Auth.js] | [Authentication] |
| [Other] | | |

### Technology Decisions

For each non-obvious choice, explain why:

**[Technology/framework]**: [Why this over alternatives. Reference `company/product-principles.md` build-vs-buy stance if relevant.]

---

## Data Model

### Key Entities

**[Entity 1: e.g. User]**
```
id          UUID        Primary key
email       string      Unique, required
created_at  timestamp
[field]     [type]      [notes]
```

**[Entity 2]**
```
[fields]
```

### Relationships
- [Entity 1] has many [Entity 2]
- [Entity 2] belongs to [Entity 1]

### Data Flows
1. [How data moves through the system for the primary flow]
2. [Any async processes, queues, or background jobs]

---

## API Design

### Endpoints

| Method | Path | Purpose | Auth required |
|---|---|---|---|
| GET | `/api/[resource]` | [Description] | Yes/No |
| POST | `/api/[resource]` | [Description] | Yes/No |
| PUT | `/api/[resource]/:id` | [Description] | Yes |
| DELETE | `/api/[resource]/:id` | [Description] | Yes |

### External Integrations

| Service | Purpose | SDK/API used | Fallback if unavailable |
|---|---|---|---|
| [Service name] | [What it's used for] | [Library/version] | [Graceful degradation] |

---

## Security Considerations

- [ ] Authentication approach: [method]
- [ ] Authorisation model: [RBAC / ownership-based / etc]
- [ ] PII handling: [what's stored, how long, how encrypted]
- [ ] Input validation: [approach for all user inputs]
- [ ] Secrets management: [env vars, vault, etc]

---

## Infrastructure & Deployment

| Concern | Approach |
|---|---|
| Hosting | [e.g. Vercel, Railway, AWS] |
| Database hosting | [e.g. Supabase, PlanetScale, RDS] |
| CI/CD | [e.g. GitHub Actions] |
| Monitoring | [e.g. Sentry, Datadog] |
| Local dev | [e.g. docker compose, .env.local] |

---

## Implementation Plan

Suggested build order (each item should be completable independently):

1. [ ] [First thing to build — usually data model + API skeleton]
2. [ ] [Second thing]
3. [ ] [Third thing]
4. [ ] [Integration/wiring]
5. [ ] [UI]
6. [ ] [Testing and hardening]

**Spikes / unknowns** (work needed before estimating):
- [ ] [Spike 1 — e.g. "Validate rate limits on [external API]"]
- [ ] [Spike 2]

---

## Testing Approach

| Layer | Approach |
|---|---|
| Unit tests | [What gets unit tested and how] |
| Integration tests | [Key integration paths to test] |
| Manual QA | [Acceptance criteria from PRD — who tests, how] |
| Performance | [Any load or stress testing needed?] |

---

## PRD Coverage Check

Verify all PRD requirements are addressed:

| PRD Requirement | Covered by | Notes |
|---|---|---|
| REQ-001 | [Component/section] | |
| REQ-002 | | |
| NFR-001 | | |

---

## Debate Record

| Persona | Verdict | Key concern |
|---|---|---|
| Tech Lead | | |
| PM | | |

**Gate**: [ ] All PRD requirements traceable [ ] Tech Lead supports [ ] Proceed to Step 8 approved
