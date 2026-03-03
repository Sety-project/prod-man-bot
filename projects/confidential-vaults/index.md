---
title: "Project Index — Confidential Vaults"
---

# Confidential Vaults

> Project index. Updated at the end of every pipeline step.
> Last updated: **2026-03-03** (Step 1 complete)

---

## The Idea

- Large token holders (founders, VCs, DAO treasuries) executing structured sales on public blockchains leak their intent to the market — a visible deposit into an auction contract signals a sell-off and causes front-running before the strategy can execute.
- This system uses an MPC-managed "Logical Vault" — thousands of unconnected EOA deposit addresses, off-chain auction logic running in confidential compute (Acurast), and FROST-signed withdrawals from unlinked addresses — so that the entire strategy is invisible on-chain to observers.
- A designated Auditor Key enables selective compliance disclosure to a compliance officer without making internal state public, providing an institutional-grade privacy+compliance balance.

---

## Pipeline Status

| Step | Name | Status | Notes |
|---|---|---|---|
| **1** | Idea Brief | ✅ Complete | |
| **2** | Problem Statement | ⏳ Gated | 3 outstanding questions from team required before DA can run — see below |
| **2.3** | Quick Business Case | — | |
| **2.5** | Demand Validation | — | |
| **2.7** | Shark Tank Gate | — | |
| **3** | User Stories | — | |
| **4** | Feasibility Check | — | |
| **5** | Project Overview | — | |
| **6** | PRD | — | |
| **7** | Tech Spec | — | |
| **8** | POC Scope | — | |
| **9** | Dev Package | — | |

**Current status**: `active` — Step 1 complete, Step 2 gated on team responses (see Outstanding Items)

---

## Outstanding Items (blocking Step 2)

| # | Item | Owner | Status |
|---|---|---|---|
| 1 | **Prior document (Epic 3)** — does an existing architecture document exist? If yes, share it before the Problem Statement debate begins. | Team | Awaiting response |
| 2 | **Bidder discovery mechanism** — how do bidders find auctions? State the hypothesis: pre-approved registry, seller-sourced pool, or other. | Team | Awaiting response |
| 3 | **POC address monitoring scale** — rough order of magnitude for POC: ~100 addresses or ~100,000? Determines infrastructure approach. | Team | Awaiting response |

**Running in parallel** (initiated by Tech Lead, do not block Step 2):

| Spike | What to confirm |
|---|---|
| FROST on Etherlink | Existing audited implementation vs. custom build — 6–8 week scope difference |
| Acurast MPC SLAs | Liveness guarantees and node failure escalation path |
| Address monitoring indexing | RPC polling vs. third-party indexer vs. custom light client |

---

## Key Decisions (Step 1)

| Decision | Outcome | Rationale |
|---|---|---|
| **Revenue model** | Basis points on settled auction volume + minimum floor fee per auction | OTC desk standard; aligns fee with seller outcome; TVL-based and subscription models ruled out |
| **Architecture shape** | MPC Logical Vault on Acurast (production target) / single TEE or Lit Protocol (POC) | Acurast is the right production architecture if spikes pass; POC should validate ingress/egress privacy only, not full auction |
| **Jurisdiction anchor** | UAE (VARA) or Switzerland (FINMA/DLT Act) | U.S. explicitly excluded at MVP — mixing architecture triggers BSA/FinCEN exposure; formal legal opinion required before Step 4 |
| **POC hypothesis** | "Does the invisible deposit/withdrawal UX create enough user value to justify building the full auction system?" | Per Tech Lead: POC should test ingress/egress only; auction logic is Step 3–8 work |
| **ERC-5564 / Umbra** | Not a replacement — architecturally incompatible (recipient owns key vs. MPC owns key); Umbra solves ingress only, not egress or auction. Umbra is the competitive reference for Step 2.3. Demand validation must test the auction value prop, not just the privacy deposit. | Research note — see debate-log.md |

---

## Artifacts

| Artifact | File | Status |
|---|---|---|
| Idea Brief | [01-idea-brief.md](01-idea-brief.md) | ✅ Complete |
| Problem Statement | [02-problem-statement.md](02-problem-statement.md) | ⏳ Not started |
| Quick Business Case | [02.3-quick-business-case.md](02.3-quick-business-case.md) | — |
| Shark Tank Memo | [02.7-shark-tank-memo.md](02.7-shark-tank-memo.md) | — |
| User Stories | [03-user-stories.md](03-user-stories.md) | — |
| Project Overview | [04-project-overview.md](04-project-overview.md) | — |
| PRD | [05-prd.md](05-prd.md) | — |
| Tech Spec | [06-tech-spec.md](06-tech-spec.md) | — |
| POC Scope | [07-poc-scope.md](07-poc-scope.md) | — |
| Debate Log | [debate-log.md](debate-log.md) | ✅ Active |
| Pipeline Status | [status.json](status.json) | ✅ Current |
