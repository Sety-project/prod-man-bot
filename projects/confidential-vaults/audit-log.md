---
title: Audit Log — Confidential Vaults
---

# Audit Log

> One-off session record. Not a pipeline artifact.
> Session date: **2026-03-03**

---

## Interaction 1 — `/new-project` (idea submission)

**Input**: Full idea description — privacy-preserving asset management system on Etherlink + Acurast, Dutch Auctions, Logical Vault MPC architecture, FROST signing, Auditor Key. Included user stories for Epics 1–5.

**Documents created**:
- `projects/confidential-vaults/status.json` — Machine-readable pipeline state; status=active, step 1, all scorecard fields null.
- `projects/confidential-vaults/debate-log.md` — Created with Step 1 CPO and PM persona debate entries.
- `projects/confidential-vaults/01-idea-brief.md` — Populated from template; included idea summary, problem framing, product shape disambiguation (4 shapes evaluated), initial assumptions, open questions, and strategic signals.

**Changes**:
- CPO gave conditional support — flagged undefined revenue model and missing first-customer specificity.
- PM gave support — flagged ICP specificity and error state handling gaps.
- Open questions tracker seeded with 9 items covering revenue model, regulation, FROST maturity, Acurast SLAs, and address monitoring scale.

---

## Interaction 2 — DeFi Expert + Compliance persona review of open questions

**Input**: "get @personas/capital-markets-defi-expert.md and @personas/compliance.md to take a look at those open questions"

**Documents updated**:
- `projects/confidential-vaults/debate-log.md` — Added Step 1 Ad-Hoc section with DeFi Expert and Compliance outputs.

**Changes**:
- Revenue model resolved: basis points on settled auction volume (10–25bps) + minimum floor fee ($2K–$5K per auction). TVL-based and subscription models explicitly rejected.
- Jurisdiction decision: UAE (VARA) or Switzerland (FINMA/DLT Act) as operating anchor; U.S. excluded at MVP due to BSA/FinCEN mixing exposure analogous to Tornado Cash.
- Bidder discovery flagged as structural gap: fully private system cannot have public auction discovery — options are pre-approved registry, seller-sourced pool, or protocol registry. Answer changes GTM and product description.
- Compliance non-negotiables listed: KYC gating at deposit address issuance, OFAC sanctions screening, transaction monitoring, Travel Rule compliance, Auditor Key redesigned as real-time compliance oracle.

---

## Interaction 3 — Tech Lead feasibility review

**Input**: "can you also check via @personas/tech-lead.md"

**Documents updated**:
- `projects/confidential-vaults/debate-log.md` — Added Step 1 Ad-Hoc Tech Lead feasibility section.

**Changes**:
- 3-month constraint flagged as at severe risk for full MPC+FROST system (4 hard problems running in parallel).
- Unlinked withdrawal understated in complexity — requires mapping pool, liquidity management, and gas across all managed addresses.
- 3 parallel spikes required: FROST on Etherlink (existing audited implementation vs. custom build, 6–8 week scope difference), Acurast MPC SLAs (liveness guarantees, node failure path), address monitoring indexing (RPC polling vs. third-party indexer vs. custom light client).
- POC recommendation seeded: scope to ingress/egress privacy mechanics only; defer auction logic to Steps 3–8.

---

## Interaction 4 — Tech Lead alternative architecture assessment

**Input**: "what alternative architectures would the tech lead consider?"

**Documents updated**:
- `projects/confidential-vaults/debate-log.md` — Added Step 1 Tech Lead Alternative Architecture Assessment section.

**Changes**:
- Decomposed the problem into 4 separable technical challenges: key management, confidential execution, address monitoring, unlinked withdrawal.
- 5 alternatives evaluated: Single TEE (AWS Nitro), Lit Protocol MPC-as-a-service, TEE+MPC hybrid, Oasis Sapphire bridge, minimal POC (TEE ingress/egress only).
- Recommendation: Minimal POC using single TEE with 5–10 test users and no auction logic is the only option feasible within 3 months. Full Acurast MPC+FROST is the correct production target, contingent on spikes.
- TEE deprioritised for production (hardware vulnerability history: Plundervolt, SGAxe) but retained as POC vehicle.

---

## Interaction 5 — Create index.md

**Input**: "create the index.md as per @workflows/idea-to-poc.md"

**Documents created**:
- `projects/confidential-vaults/index.md` — Project index with 3-bullet idea summary, pipeline status table (Steps 1–9), outstanding items table (3 blocking items), parallel spikes table, key decisions table (4 decisions from Step 1 debate), and artifacts table.

---

## Interaction 6 — Update 01-idea-brief.md from debate log

**Input**: "update @projects/confidential-vaults/01-idea-brief.md based on debate log for step 1"

**Documents updated**:
- `projects/confidential-vaults/01-idea-brief.md` — Multiple sections updated to reflect debate outcomes.

**Changes**:
- TEE row in Product Shape Disambiguation rewritten to distinguish "deprioritised for production" vs "retained as POC architecture."
- POC architecture clarification paragraph added (phased approach: single TEE for POC, Acurast MPC+FROST for production, contingent on 3 spikes).
- Assumption #5 (regulatory jurisdiction): struck out original text; replaced with resolved decision (UAE/Switzerland, U.S. excluded).
- Assumption #6 (revenue model): struck out original text; replaced with resolved bps structure.
- Assumption #7 (3-month build): risk profile updated to reflect that full system is unlikely in 3 months; POC scoped to ingress/egress is achievable.
- Open Questions section replaced with status-tagged tracker (❌ blocks Step 2, ✅ resolved, ⚠️ partially resolved, 🔧 spike in parallel).
- Strategic Signals: regulatory risk signal added; 4 debate flags added (complexity × constraint, bidder discovery gap, compliance-must-be-designed-in, Umbra competitive reference).

---

## Interaction 7 — ERC-5564 similarity investigation

**Input**: "does the proposal seem similar to ERC-5564? Anything to consider if it does?"

**Documents updated**: None at this step — research output only, logged in next interaction.

**Changes (analysis)**:
- Ingress pattern (one-time deposit address per user, unlinked to depositor) is superficially similar to ERC-5564/Umbra.
- Architecturally incompatible at the custody model level: ERC-5564 recipient owns the derived private key; Confidential Vaults MPC owns all keys — this is the core difference that enables egress unlinking and auction logic.
- Regulatory distinction: ERC-5564 has no pool so no mixing exposure; Confidential Vaults has a logical pool, which is where BSA mixing risk originates.
- POC risk identified: ingress/egress-only POC will look identical to Umbra from user perspective — demand validation must test the auction value proposition specifically.

---

## Interaction 8 — Log ERC-5564 findings into docs

**Input**: "log into debate log + the other docs (index, 01-idea-brief) as you think is needed"

**Documents updated**:
- `projects/confidential-vaults/debate-log.md` — Added Step 1 Research Note: ERC-5564 Comparison section with full technical comparison, regulatory distinction, and demand validation warning.
- `projects/confidential-vaults/01-idea-brief.md` — ERC-5564 Stealth Addresses (Umbra) added as explicit row in Product Shape Disambiguation table; ERC-5564/Umbra demand validation risk flag added to Strategic Signals debate flags.
- `projects/confidential-vaults/index.md` — ERC-5564/Umbra architecture incompatibility added as a row to Key Decisions table.

---

## Interaction 9 — Create audit-log.md (this document)

**Input**: "as a 1-off, please create a 'audit-log.md' file in the project folder from our chat history that shows the exact inputs/questions I made, and the docs you updated, with 3-4 concise bullets to briefly describe the changes made."

**Documents created**:
- `projects/confidential-vaults/audit-log.md` — This file.

---

_Session end. Pipeline status: Step 1 complete. Step 2 gated on 3 team responses (prior architecture doc, bidder discovery mechanism, POC address scale). 3 spikes running in parallel._
