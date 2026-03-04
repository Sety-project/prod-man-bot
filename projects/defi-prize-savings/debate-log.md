---
title: Debate Log — defi-prize-savings
---

# Debate Log — defi-prize-savings

Running record of all persona debates for this project.

---

## Step 1 — Idea Brief Debate (2026-02-14)

See `01-idea-brief.md` for the full brief and debate output.

**Participating personas**: CPO, PM
**Verdict**: Conditional — proceed to Step 2 with compliance question surfaced

---

## Step 2 — Problem Statement Debate (2026-02-14)

See `02-problem-statement.md` for full artifact and debate.

**Participating personas**: Devil's Advocate (first), CPO, PM, UX
**Gate verdict**: Conditional — proceed to Step 2.5

**DA conditions (must be resolved before Step 3)**:
1. Jurisdiction confirmed + regulatory structure validated by compliance resource
2. PoolTogether differentiation narrative explicitly stated
3. Yield floor policy defined (minimum APY before draws suspend)
4. Smart contract audit scoped and timeline confirmed

**Constructive debate conditions (must be resolved before Step 3)**:
5. Primary user type decision — User A (crypto-native) or User B (crypto-curious fiat saver)
6. Insurance/hedge mechanism for principal safety specified

**Key tension unresolved**: CPO wants mainstream (User B) for differentiation from PoolTogether and TVL ceiling; PM + UX flag User B adds 60–90 days to build. Decision required at or before Step 3.

---

## Action Packs Generated (2026-02-15)

Two action packs generated per post-gate rule (Step 2 Conditional verdict triggered action pack generation):

1. **`actions/resolve-step2-conditions.md`** — 5 tasks covering DA conditions 1–4 and debate condition 6. Time-boxed to 2 weeks (deadline 2026-03-01). Mid-point check-in: 2026-02-22. Run in parallel with demand validation.
2. **`actions/demand-validation.md`** — 3 tasks (design partner outreach, community posts, landing page) for Step 2.5 gate. Also informs condition 5 (User A vs User B decision). Time-boxed to 2 weeks (deadline 2026-03-01). Mid-point check-in: 2026-02-22.

**Current pipeline status**: Step 2.5 — Demand Validation (in progress, pending team execution of action packs).

---

## Step 2.7 — Shark Tank Memo: TEST RUN (2026-02-15)

**Mode**: Test run — process validation only. Demand validation (Step 2.5) not yet completed. Sections 5 (demand signals) and 7 (traction) contain placeholder data. This memo is NOT ready for panel review.

**Artifact**: `02.7-shark-tank-memo.md`

**Persona pre-review conducted**:

| Persona | Sections reviewed | Panel Prep Notes placed |
|---|---|---|
| Devil's Advocate | Section 8 (Regulatory & Legal) | Yes — flagged 5 unresolved compliance questions, recommended panel not approve Go until jurisdiction confirmed and securities risk assessed |
| CPO | Sections 4, 5, 6, 12, 13 | Yes — flagged revenue thin at base case TVL, GTM weak, product-vs-feature question unresolved |
| Tech Lead | Section 3 (Solution, Tech, Audit) | Yes — flagged 3-month timeline tight, audit as critical path, User B adds 1–2 months |
| PM | Full memo consistency check | Yes — found 6 issues (see below) |

**PM consistency issues**:
1. User A vs User B not committed — memo should take a stance
2. Revenue numbers consistent but range presentation could be clearer
3. Traction section empty (expected in test mode — critical for real submission)
4. Timeline tension between unresolved compliance questions and proposed build start date
5. Product-vs-feature strategic question buried in a prep note, should be surfaced earlier
6. Minor: audit cost referenced consistently across sections (no issue)

**Process observations (test run findings)**:
- Template populated correctly from prior artifacts — no structural gaps
- Persona pre-review worked as designed — each persona contributed to their assigned sections and added Panel Prep Notes
- Key gap identified: the memo is strongest on problem/solution and weakest on traction/GTM — this is structural (demand validation hasn't happened) but also a process signal that Step 2.5 results are load-bearing for the panel's decision
- The "Panel Prep Notes" format works well — they surface the questions the panel should ask without cluttering the main memo content
- Action pack system provided clear cross-references (Task 1, Task 4, etc.) — this makes the memo traceable to ongoing work

**Verdict**: Process validated. Memo structure is sound. Before real panel submission: (1) complete Step 2.5 demand validation, (2) resolve Step 2 conditions (especially Task 1 — jurisdiction), (3) PM to revise memo with real data and take a position on User A vs B and product vs feature.

---

---

## Revalidation — 2026-03-04

**Trigger**: Template drift — `templates/02.3-quick-business-case.md` and `templates/02.7-shark-tank-memo.md` updated; `workflows/idea-to-poc.md` Step 2.3 and 2.7 processes updated. No changes to `company/` or `personas/`.

**Replayed from**: Not a full replay — template drift only. No debates re-run. Demand validation in progress — not disturbed.

**Scope of changes**:

### 02.3-quick-business-case.md — backfilled
- Human Data Input table added (all blank — team to fill before Step 2.5 results are logged)
- Market Structure section formalised: Emerging/Fragmented with unoccupied mainstream sub-segment; entry strategy = first-mover category creation
- MOAT Analysis table (7 rows): Primary moat is TVL flywheel (network effects, Weak→Strong); speed/execution window (Weak→Medium); no data moat, no domain expertise, no regulatory positioning. Primary moat = TVL flywheel; secondary = 18-month speed window.
- CAC likelihood section added: Low confidence; B2C deposit product means per-user CAC payback of 2–10 years is structural; relevant metric is cost per $1 of TVL acquired, not per-user CAC
- Two new scorecard dimensions added:
  - Capital Efficiency: **2 / Medium** — significant upfront (audit $30-100k + 2-3 FTE build); revenue meaningful only at $25M+ TVL; long horizon to break-even
  - Competitive Intensity: **3 / Medium** — uncontested mainstream UX sub-segment; but code is open source, forkable; PoolTogether covers adjacent segment
- Conviction ratings added to existing four dimensions; Revenue Velocity conviction = High (we're certain it's a 2)
- Scorecard: sum 12 → 17; min unchanged at 2 (Revenue Velocity and now also Capital Efficiency); classification unchanged (Conditional)
- Classification section updated: conviction adjustment not triggered (no Low/Insufficient); data inputs that would change the verdict added

### 02.7-shark-tank-memo.md — regenerated from updated template (test run)
- UX persona added to header attribution (was missing; UX Panel Prep Notes already existed in Section 13 — now formalised)
- Conviction indicators `[Evidence: ...]` added throughout: Problem=Medium, Market=Medium, MOAT=Medium, GTM=Low, Financial=Low
- Quantified impact added to Problem section: $70/year incremental yield on $2k deposit; Premium Bonds mechanic evidence as behavioural proxy
- MOAT Assessment table added to Solution section (populated from 02.3)
- Market structure section added to Market Opportunity
- New vs existing customers section added to GTM: new customers, net new acquisition required; wallet app as post-launch amplifier only
- Revenue projections restructured to Conservative/Base/Upside with Year 1/Year 2 TVL and revenue; key financial assumptions table added with confidence ratings
- Infrastructure spend added to break-even analysis
- Operations Plan section added (Section 12): self-serve support, onboarding flow, scalability constraints, ongoing costs
- Strategic vs Financial build type section added: Both, with Financial as primary; product-vs-feature question explicitly surfaced for panel; minimum financial return threshold named ($25M+ TVL / 18 months)
- Panel Review updated: conviction summary table added; scoring dimensions expanded from 8 to 11 (added Capital efficiency, Operations readiness; renamed/updated existing dimensions)
- [PLACEHOLDER] sections preserved — memo is still not ready for real panel until demand validation complete

**Demand validation**: In progress (awaiting-human). Not disturbed. Testing the right question.
