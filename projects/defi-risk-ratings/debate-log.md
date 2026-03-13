---
title: Debate Log
---

# Debate Log — DeFi Risk Ratings

> **Project**: On-Chain Collaborative Risk Rating Platform\
> **Slug**: `defi-risk-ratings`\
> **Started**: 2026-02-16

---

## Revalidation — 2026-03-13

**Trigger**: Workflow and template changes (shape interdependence classification added to Step 1/2; competitive-intel integration formalised in Step 2.3 workflow). Uncommitted competitive-intel data (`competitive-intel/`, generated 2026-03-11) available post-last-touch commit.

**Replayed from**: Step 2.3 (business case). Steps 1 and 2 were template drift only (backfilled without replay). Steps 2.5+ are untouched — demand validation human data preserved.

**Key changes in output**:
- `01-idea-brief.md`: Shape relationship field backfilled — **Independent**. No debate impact.
- `02-problem-statement.md`: Two evidence items upgraded using competitive-intel. "Audit accountability" evidence strengthened with CertiK/Swaprum/Merlin DEX/Arbix Finance case data [Source: Halborn, DL News]. "Users find current risk info insufficient" upgraded from Assumed to **Partially Validated** (supply-side documentation from Zellic, Halborn — not yet direct user research).
- `02.3-quick-business-case.md`: Two new competitors added: **RedStone/Credora** (High threat — live on Morpho, S&P/Coinbase Ventures backed, committee consensus model with no staking/slashing) and **Chaos Labs** (Medium-High threat — $55M Series A, risk oracle infrastructure on Aave/GMX). Exponential entry updated: added conflict-of-interest framing (20bps on trades from rated protocols). Gauntlet entry updated: vault curation pivot, $1B+ Morpho Vaults, moving up-market. Market structure upgraded to **Emerging → Accelerating**. MOAT network effects entry annotated: Exponential's DeFiLlama distribution advantage matters during cold start. Competitive Window urgency note added (score unchanged at 3). Why Now updated: first-mover claim qualified — Credora on Morpho before us, differentiation is accountability mechanism not timing.
- `actions/demand-validation.md`: Morpho promoted to priority #1 outreach target (Credora already live). "Already have Credora" objection response added. B2B pitch updated with conflict-of-interest angle. Customer language guidance added to Task 2 (lead with "audits aren't enough," avoid "stake-backed" jargon). Code4rena and Sherlock added to Task 4 supply-side outreach.

**Demand validation note**: The willingness-to-pay question is now more pointed than originally framed. It is no longer "will you pay for risk ratings?" but "will you pay for stake-backed ratings when you can get consensus-based ratings for free or cheaper (Credora)?" This is a harder question and the team should expect it. [Source: competitive-intel/pipeline-impact.md §2]

**Scorecard status**: Unchanged. Classification remains Conditional. No dimension scores changed — competitive-intel confirmed the analysis, added urgency, and added two competitors, but did not change the fundamental commercials or wedge. Competitive Window urgency is a qualitative flag, not a score change.

---

## Step 1 — Idea Brief

### Debate: Idea Brief — Step 1

**Participating personas**: CPO, PM (per debate protocol — no Devil's Advocate at Step 1)

---

#### CPO Perspective

This idea has strong strategic alignment — it sits in our DeFi/capital markets core, uses blockchain for genuine structural advantage (on-chain staking creates accountability impossible off-chain), and targets a segment we already understand. The skin-in-the-game mechanic is a real differentiator against existing audit firms and could create a defensible network effect: more staked capital = more credible ratings = more consumers = more fees = more Risk Managers. The competitive landscape needs mapping — DefiSafety, Gauntlet, and Credmark all exist but none use a stake-backed model — so the angle is distinct, not the category. My concern at this stage is the two-sided marketplace cold start problem: this only works if both Risk Managers and rating consumers show up, and bootstrapping both simultaneously is notoriously hard. The revenue model also needs sharpening — "protocol fees" is too vague. We need to name the one revenue stream for MVP (likely a fee on rating access or a protocol-level take on staking rewards) and sketch the unit economics before Step 2.

**Verdict**: Support — the strategic fit is high and the differentiation angle is real. Proceed to Step 2, where the cold start problem and revenue model must be addressed head-on.

---

#### PM Perspective

The problem statement is specific and grounded in real user pain — DeFi exploits and rug pulls are not theoretical, and the misalignment between auditors' incentives and users' outcomes is well-documented. However, several requirements-level questions need answering before this becomes buildable. First, the slashing oracle design is the single hardest problem in this product: what constitutes a "risk event," who triggers slashing, and how do you prevent gaming (Risk Managers only rating safe blue-chip protocols to avoid slashing)? This isn't a nice-to-have design question — it's the core mechanism. Second, the scope needs aggressive narrowing: rating all protocols AND tokens AND yield strategies is far too broad for a 3-month POC. I'd want to see this scoped to protocol-level ratings only at MVP. Third, the "Risk Manager" user type needs clearer definition — are these anonymous on-chain participants, or KYC'd professionals? This has massive implications for trust, regulatory classification, and UX. Finally, compliance requirements flagged in the brief (credit rating agency classification, investment advice) must be captured as explicit constraints in Step 2, not open questions.

**Verdict**: Support — the user problem is real and the idea is well-framed. The open questions are substantive but appropriate for Step 2. Scope narrowing and slashing oracle design are the two items I'll be watching hardest.

---

#### Tensions

- **CPO wants to emphasise competitive differentiation and revenue model clarity**; PM wants to emphasise mechanism design and scope narrowing. These are complementary, not conflicting — both are valid inputs to Step 2.
- **Complexity risk**: Both personas acknowledge this is a "High" complexity idea. The 3-month constraint will be the forcing function — if the slashing oracle can't be designed simply, the POC scope will need to test a simpler version of the thesis.

#### Synthesis

The idea brief captures a genuine, well-aligned opportunity. The skin-in-the-game differentiation is the core insight and must be preserved through every scope cut. Both CPO and PM support proceeding to Step 2, where the following must be addressed:

1. **Revenue model**: Name one specific revenue stream for MVP and sketch unit economics.
2. **Slashing oracle design**: Propose at least one feasible mechanism, even if simplified for POC.
3. **Scope**: Narrow to protocol-level ratings only. Tokens, yield strategies, and B2B integrations are v2.
4. **Regulatory classification**: Engage compliance resource on credit rating agency / investment advice exposure.
5. **Cold start strategy**: Propose a bootstrapping approach for both supply (Risk Managers) and demand (consumers).

#### Gate: Proceed?

- **Yes** — both CPO and PM support. The idea brief captures the opportunity accurately and surfaces the right open questions. Ready for Step 2 (Problem Statement) where the Devil's Advocate will scrutinise regulatory and operational risks before the constructive debate begins.

---

## Step 2 — Problem Statement

### Debate: Problem Statement — Step 2

**Participating personas**: Devil's Advocate (mandatory, first), CPO, PM, UX, Tech Lead
**Date**: 2026-02-16

---

#### Devil's Advocate (Goes First)

Three areas of concern — two constraints and one item to monitor:

**Regulatory classification (Constraint)**: A platform that publishes risk scores for financial protocols walks directly into credit rating agency regulation in multiple jurisdictions. In the EU, CRA Regulation (EC 1060/2009) governs entities providing credit ratings. In the US, the SEC regulates NRSROs. If DeFi protocols are classified as financial instruments (which MiCA is moving towards in the EU), then a platform rating them may need CRA registration — or at minimum, a clear legal opinion that it doesn't. The "decentralised" defence is weaker than teams assume: if the company operates the frontend, curates the scoring methodology, or profits from the ratings, regulators may treat it as a centralised rating service regardless of on-chain settlement. **Question for the team**: Has the compliance resource confirmed whether this product requires CRA registration in the EU or NRSRO registration in the US — or produced a legal opinion on why it's exempt? This must happen before Step 3.

**Investment advice classification (Constraint)**: Publishing risk scores that users rely on for capital allocation decisions could be classified as investment advice under MiFID II (EU) or the Investment Advisers Act (US). The distinction between "information" and "advice" is thin and jurisdiction-dependent. If risk scores are presented alongside specific protocols with a recommendation (even implied — e.g., a traffic-light system), regulators may view this as directed advice. **Question for the team**: What legal framing ensures the product is classified as information provision, not investment advice? This shapes the entire UX and how scores are presented.

**Slashing mechanism — misuse and legal liability (Monitor)**: If a Risk Manager is slashed and disputes the outcome, what happens? On-chain finality doesn't eliminate off-chain legal claims. A slashed Risk Manager in a litigious jurisdiction could sue the protocol operator for unjust loss of staked assets. Additionally, what prevents a well-capitalised actor from staking heavily, issuing misleadingly positive ratings, and profiting from the rated protocol (e.g., via a position in the token)? **Question for the team**: What is the dispute resolution mechanism, and has the legal liability of automated slashing been assessed?

**Verdict**: **Conditional** — no hard blockers, but two conditions must be met before proceeding past Step 2:
1. Compliance resource must provide a preliminary opinion on CRA/NRSRO and investment advice classification for the target launch jurisdiction(s).
2. The UX and product framing must be assessed for "information vs. advice" classification risk — this is a design constraint, not an afterthought.

---

#### CPO Perspective

The problem is real and the evidence for it is strong on the demand side — billions lost, audit accountability gap is well-documented, and DeFi users are an existing paying market for alpha/data tools (Nansen at ~$150/month proves willingness to pay for on-chain intelligence). The skin-in-the-game angle is a genuine differentiator — no existing player does this.

Concerns: (1) Competitive landscape is more developed than the brief suggests — Exponential.fi, L2Beat, DefiSafety, Gauntlet all exist. None use staking/slashing, but "risk ratings for DeFi" is not empty — we need a clear articulation of why stake-backed is so much better that users switch. (2) Two-sided marketplace cold start remains the hardest GTM problem — propose seeding with 5–10 curated Risk Managers before opening to the public. (3) Revenue model recommendation: protocol-level take rate on staking rewards (e.g., 10%). Free rating access maximises adoption; revenue comes from staking economics.

**Verdict**: **Support** — differentiation is real, market exists, fits core expertise. Conditions: (1) name specific revenue model + sketch unit economics before Step 3, (2) competitive positioning doc showing why stake-backed wins.

---

#### PM Perspective

Problem statement is well-structured. Root cause analysis is sharp — incentive misalignment is the real insight.

Concerns: (1) "Risk event" definition for slashing is the highest-risk design item. Four categories: smart contract exploit, rug pull, economic exploit, slow-motion failure. Recommend scoping to smart contract exploits only for POC — most objectively verifiable on-chain. (2) Risk Manager persona needs clearer definition — open vs. gated, minimum qualification, track record system. (3) Falsification criteria need consumer-side metric added: "100 unique wallets query risk scores within 60 days of launch." (4) Research gaps (especially willingness to pay) must be addressed in Step 2.5.

**Verdict**: **Support** — problem is specific, user is named, hypothesis is testable. Conditions: (1) scope slashing to smart contract exploits only for POC, (2) define Risk Manager eligibility, (3) add consumer-side falsification metric.

---

#### UX Perspective

Two distinct UX challenges that will make or break this:

**Rating consumer UX**: Users need risk info at the point of decision — inside their existing workflow (DeBank, Zapper, protocol UI), not on a separate platform. If users have to leave their workflow, adoption will be low. Strongest UX play: embeddable widget or API. POC: standalone dashboard is fine, but architecture must assume integration-first. Also: showing individual rater assessments with stake amounts (rather than a blended score) may be better UX and better legally (avoids "authoritative rating" framing).

**Risk Manager UX**: Staking capital to back a rating is high-friction, high-stakes. Slashing conditions must be crystal clear before committing funds. Any ambiguity = supply-side dropout.

**Verdict**: **Support** — condition: POC must test both sides (consumer viewing scores AND Risk Manager submitting ratings with stake).

---

#### Tech Lead Perspective

Blockchain choice is justified — staking/slashing requires on-chain settlement for credibility. A database wouldn't work here.

Concerns in order of severity: (1) **Slashing oracle**: feasible POC approach is an on-chain registry of risk events with time-locked challenge period (7 days), verified against on-chain evidence (TVL drop >50%, known exploit signatures). Multisig-administered oracle for POC; decentralised oracle is v2. (2) **Smart contract security**: staking/slashing contract handles user funds → audit required before mainnet. Testnet only for POC — red line. (3) **Gas economics**: recommend L2 deployment (Arbitrum, Base, or Optimism). Read queries via off-chain indexer; only writes on-chain. (4) **Build vs. integrate**: staking mechanics leverage existing patterns. Custom build = scoring methodology + slashing logic. Frontend = standard React/Next.js + subgraph.

Estimated POC: 8–10 weeks (1 smart contract eng, 1 full-stack, 0.5 designer). Within 3-month window but tight. Slashing oracle design is the schedule risk.

**Verdict**: **Support** — technically feasible. Conditions: (1) testnet only, (2) L2 deployment, (3) multisig slashing oracle for POC, (4) audit budgeted for post-POC mainnet.

---

#### Tensions

1. **CPO wants free rating access (revenue from staking take-rate)** vs. **PM's concern that business model becomes dependent on staking volume**. Resolution: for POC, test the core mechanic first. Revenue model finalised at Step 5.
2. **UX wants both sides tested in POC** vs. **Tech Lead's tight 8–10 week estimate**. Resolution: test both but with minimal UX polish — consumer = read-only dashboard, Risk Manager = simple stake-and-rate form.
3. **DA's regulatory conditions** require compliance engagement before Step 3. Timeline dependency — start immediately as parallel workstream.

#### Synthesis

Problem statement holds up under scrutiny from all five personas. Problem is validated (on-chain loss data), user is specific (Segment 2), and root cause (incentive misalignment) is the genuine differentiating insight.

**Must-resolve before Step 2.5**:
1. Compliance resource provides preliminary opinion on CRA/investment advice classification
2. Revenue model narrowed to one mechanism (proposal: take-rate on staking rewards)
3. Slashing scoped to smart contract exploits only for POC
4. Risk Manager eligibility criteria defined

**Design constraints carried forward**:
- Testnet-only for POC
- L2 deployment for gas economics
- Multisig slashing oracle for POC
- Scores framed as information, not advice
- POC tests both sides of marketplace

#### Gate: Proceed?

**Conditional** — proceed to Step 2.5 (Demand Validation) once the four must-resolve items are addressed. Action pack generated to drive compliance inquiry and remaining items.

---

### Step 2 Gate Conditions — Resolution Record

**Date**: 2026-02-16
**Action pack**: `actions/resolve-step2-conditions.md`

All four conditions have been resolved:

| # | Condition | Resolution |
|---|---|---|
| 1 | Compliance opinion on CRA/NRSRO and investment advice classification | **Resolved.** External counsel confirms CRA/NRSRO and investment advice classification do not apply. BVI legal entity wrapper for website + smart contract deployer, with MSA to company for operations. No legal blockers. |
| 2 | Revenue model narrowed to one mechanism with unit economics | **Resolved.** Hybrid model: (1) free public scores, (2) B2B API/integration at $500–$2K/month (primary MVP revenue), (3) staking take-rate at 5–10% (secondary). MVP target: 5 integrations = ~$60K/year. DeFi Expert flagged that pure take-rate model is non-viable at early scale (~$2K/year at 50 stakers). |
| 3 | Slashing scoped to smart contract exploits; risk event defined | **Resolved.** Smart contract exploits only for POC. $100K minimum loss threshold. 50% slash for "Low Risk"/"Safe" ratings within 30 days of exploit. 7-day challenge window. 3-of-5 multisig oracle. Coverage bounties added to prevent blue-chip-only gaming. |
| 4 | Risk Manager eligibility criteria defined | **Resolved.** Gated for POC: 10–20 invited Risk Managers from security researcher, DeFi analyst, and auditor pools. $2K minimum stake per rating. Permissionless entry at v2 with reputation system and graduated slashing. |

**DeFi Expert review** (ad-hoc, called for domain relevance): Assessed the project as **Viable with conditions**. Key additional inputs: (1) revenue model must include B2B stream — take-rate alone won't work at MVP scale, (2) coverage bounties needed to prevent gaming, (3) yield source for Risk Manager rewards must be explicitly defined before mainnet. Full review recorded in action pack results.

**Gate status**: All conditions met. **Proceeding to Step 2.5 — Demand Validation.**

---

### DeFi Expert Re-Review — Incentive Design & Tokenomics Gaps

**Date**: 2026-02-16
**Triggered by**: Updated DeFi Expert persona with incentive programme design and tokenomics lenses.

The DeFi Expert re-reviewed all project artifacts through the newly added incentive design and tokenomics lenses. The overall assessment remains **Viable with conditions**, but four new gaps were identified that must be addressed by Step 5 (Project Overview). None block the current step (2.5).

#### New findings

**1. Risk Manager reward programme is an undesigned incentive campaign**

The supply side of this marketplace is an on-chain incentive programme, but it hasn't been designed like one. Missing elements:
- **Budget and time horizon** — where does the reward pool come from, how large, how long? Upgraded from "open question" to **blocker for Step 5**.
- **Epoch structure** — continuous, weekly, monthly? Flat or decaying? Flat = mercenary analysts; decaying = rewards early movers but discourages later entrants.
- **Cost-per-rating-acquired** — the equivalent of cost-per-dollar-of-TVL in liquidity campaigns. Unit economics are incomplete without this.
- **Additional anti-gaming measures** beyond coverage bounties:
  - Sybil Risk Managers (one person, multiple wallets, identical ratings)
  - Copy-cat ratings (free-riding on highest-reputation rater's analysis)
  - Wash staking (spreading $2K across 10 protocols with identical "Medium Risk" ratings — safest middle ground)
- **Transition plan** — what happens when rewards run out? Path to organic participation?

**2. Token strategy is an unasked question**

The product has a natural token-shaped hole: governance (replacing multisig for slashing disputes), value accrual (B2B revenue to token stakers via fee switch), bootstrapping (emissions fund early rewards), and ve-locking (reputation boost for locked stakers). A token is **not required for POC** and would blow the 3-month timeline. But it must be explicitly addressed at Step 5 as a v2 strategic decision — "yes with rationale" or "no with rationale." Architecture must not preclude it:
- Staking contract should support multiple staking assets
- Reward distribution mechanism should be abstract enough to swap funding sources
- Multisig slashing oracle should have a governance migration path

**3. Coverage bounty needs proper campaign design**

The first review recommended coverage bounties but was hand-wavy. Needs:
- Budget allocation: proposal 30% coverage bounties / 70% base rewards
- Multiplier curve: exponential recommended (1x base, 2x at <5 ratings, 4x at <3, 8x at 0)
- Decay: bounty drops to 1x once a protocol has 5+ active ratings
- Anti-gaming: minimum $1M TVL for a protocol to be eligible (prevents fake protocol creation)

**4. Falsification criteria missing retention metric**

Current criteria don't capture Risk Manager churn. Added recommendation: *"Risk Manager 90-day retention rate falls below 50%"* as falsification criterion (d). If 20 join but 15 withdraw within 60 days because reward economics don't work, the marketplace collapses.

#### Conditions carried forward to Step 5

| # | Condition | Must resolve by |
|---|---|---|
| 5 | Risk Manager reward programme designed as a proper incentive campaign (budget, epochs, cost-per-rating, decay, anti-gaming, transition plan) | Step 5 |
| 6 | Token strategy explicitly addressed — yes/no with rationale; architecture must not preclude | Step 5 |
| 7 | Coverage bounty campaign design (budget split, multiplier curve, decay, min TVL threshold) | Step 5 |
| 8 | Falsification criteria updated to include Risk Manager retention metric | Step 5 |

**These do not block Step 2.5 or Step 2.7.** They must be resolved before the Project Overview (Step 5) gate closes.

---

## Step 2.5 — Demand Validation

**Date started**: 2026-02-16
**Purpose**: Before committing to user stories, PRD, and tech spec, get real-world signal that DeFi users want stake-backed risk ratings and that protocols would pay to integrate them.

Action pack generated: `actions/demand-validation.md`

---

### Tech Lead Re-Review — Post-Tezos Expertise Update

**Date**: 2026-02-18
**Trigger**: Re-review of all project artifacts following addition of Tezos (SmartPy/Ligo/Michelson) as deep in-house capability in `company/vision.md`.

#### Overall Assessment

Original technical assessment holds. Blockchain is justified, testnet-only red line stands, L2 deployment and multisig oracle remain correct calls. 8–10 week estimate is still tight but feasible with current scope.

#### New Items Raised

**1. Chain selection must be an explicit decision (Severity: Medium — resolve by Step 7)**

Tezos is now confirmed as deep in-house capability, which means the EVM L2 default needs to be a conscious choice, not an assumption. Assessment:

- **EVM L2 recommended for POC.** The protocols we're rating are overwhelmingly EVM-based. Target users (Segment 2) hold assets on EVM chains. Building on Tezos while rating EVM protocols creates cross-chain UX friction that kills adoption.
- **Tezos formal verification advantage is real** — Michelson is designed for it, and it's relevant for a staking/slashing contract. But it's a v2 mainnet-hardening consideration, not a POC priority.
- **Tezos-native product (rating Tezos DeFi protocols) is a separate opportunity** — flag it, don't conflate it with this POC.

**2. Token-readiness = interface abstraction only, not token infra (Severity: Medium — scope guard for Step 7)**

DeFi Expert's conditions 5–8 correctly flag that architecture should not preclude a future token. Concrete guidance for the build:

- **DO**: Use ERC-20 interface pattern for staking asset (not hardcoded). ~2 hours additional design.
- **DO**: Separate reward distribution contract from staking/slashing logic.
- **DO NOT**: Build governance migration, token contracts, or fee switches. These are v2. Multisig admin key is fine for POC.

Risk: "architecture must not preclude a token" can become "build half a token system." That's scope creep. POC accepts a single ERC-20 (USDC on testnet) with a swappable interface. Full stop.

**3. Slashing oracle contract needs an early spike (Severity: High — schedule risk)**

Mechanism is well-defined (3-of-5 multisig, 7-day challenge, on-chain evidence, $100K threshold). But the smart contract implementation has unresolved design questions:

- How does the challenge window work on-chain? Timelock on slash tx? Separate dispute contract?
- Default behaviour if multisig is unresponsive during the 7-day window?
- Exploit report submission format — on-chain calldata, IPFS hash, or off-chain with on-chain attestation?

**Recommendation**: Schedule a 2–3 day spike of the slashing oracle contract in the first week of Step 3–4 work. If the oracle is harder than expected, we find out before it eats the timeline.

**4. Indexer/subgraph dependency unspecified (Severity: Low — resolve at Step 7)**

Original review noted "read queries via off-chain indexer; only writes on-chain" but no artifact specifies:

- Which indexer (The Graph subgraph, Ponder, custom)?
- What data needs indexing (rating submissions, stake amounts, slashing events, challenge states, aggregated scores)?
- Latency requirements — if a protocol is exploited and the dashboard still shows "Safe" due to indexer lag, that's a credibility problem.

Standard dependency. Needs a line in the Tech Spec.

**5. Consider 1–2 Tezos protocol conversations in demand validation (Severity: Low — during Step 2.5)**

Demand validation pack targets EVM protocols exclusively. Correct for the primary market. But Tezos DeFi protocols (Plenty, Youves, Kolibri, SpicySwap) have fewer risk tooling options — less competition, potentially easier first customers. Trade-off: smaller market, smaller revenue potential.

Not recommending a chain change. But 1–2 Tezos protocol conversations during existing outreach is a low-cost signal test. If Tezos protocols are desperate for risk tooling and EVM protocols are lukewarm, that's important strategic data.

#### Items Summary

| # | Item | Severity | Resolve by |
|---|---|---|---|
| 1 | Chain selection — explicit decision (recommend EVM L2) | Medium | Step 7 |
| 2 | Token-readiness — interface abstraction only | Medium | Step 7 (scope guard) |
| 3 | Slashing oracle spike — schedule early | High | First week of build |
| 4 | Indexer choice and data model | Low | Step 7 |
| 5 | Tezos ecosystem demand signal | Low | Step 2.5 (now) |

**None of these block Step 2.5.** Items 1–4 must be addressed by Step 7. Item 5 is a tactical suggestion for the demand validation team.

---

## Revalidation — 2026-02-23

**Trigger**: Pipeline workflow updated since project last touched (2026-02-18). Key changes:
- `workflows/idea-to-poc.md`: New Step 2.3 (Quick Business Case) added between Steps 2 and 2.5. Throwaway prototype technique added to Step 2.5. Shark Tank memo template renamed. Revalidation section added.
- `templates/02.3-quick-business-case.md`: NEW template for the Quick Business Case step.
- `templates/stakeholder-briefing.md`: NEW template for on-demand stakeholder briefings.
- `templates/02.7-shark-tank-memo.md`: Renamed from `02b-shark-tank-memo.md` (content unchanged).
- `company/vision.md`: Tezos (SmartPy/Ligo/Michelson) added as deep in-house capability (already assessed in Tech Lead re-review of 2026-02-18 — no additional impact).

**Replayed from**: Step 2.3 (new step — artifact was missing entirely)

**Impact assessment**:
- Steps 1–2: Still valid — no re-evaluation needed
- Step 2.3: Invalidated (missing) — generated during this revalidation
- Step 2.5: Needs re-evaluation — assessed throwaway prototype eligibility → **not recommended**. Existing demand validation approach confirmed as correct. Action pack does not need updating.

**Key outputs**:
1. `02.3-quick-business-case.md` generated — formalises the business case analysis that was partially done during Step 2 gate resolution
2. **Classification**: Conditional — all binary filters pass, scorecard sum 12 (min 2 on Revenue Velocity)
3. **Prototype assessment**: Not recommended — value prop is structural (stake-backed accountability), not experiential. B2B outreach and user interviews are the correct validation techniques.
4. **Demand validation conditions from Step 2.3**: Two questions must be resolved: (a) will 3+ protocol teams verbally commit to paid API integration? (b) will 5+ qualified analysts express willingness to stake $2K+? These align with the existing action pack's gate criteria — no change needed.
5. **Scorecard**: Demand Confidence 3, Strategic Leverage 4, Revenue Velocity 2, Competitive Window 3. Revenue Velocity is the weakest axis (marketplace cold start).
6. **Template drift**: `stakeholder-briefing.md` template is new but not needed until generated on demand — no backfill required. Shark Tank memo rename is filename-only — no content impact.

**No changes to demand validation action pack required.** The project continues at Step 2.5 as before, with the Quick Business Case now formalised as a retroactive artifact.

---

## Revalidation — 2026-02-25

**Trigger**: Multiple context and persona updates since last-touched commit (`ade3a88`, 2026-02-23).

Key changes:
- `company/product-principles.md`: Principle 7 replaced with "Build above the line" — AI replication line concept, 18-month test, weekend project test, anti-pattern #8 added ("Building below the line"). Step 2.3 now explicitly required to include AI displacement risk assessment.
- `personas/devils-advocate.md`: New "AI Displacement Risk" section (5 questions). New hard red line: project cannot proceed past Step 2 if team cannot articulate where value is embedded.
- `personas/cpo.md`: Two new evaluative questions on embedded knowledge and AI replication line. New red line: no defensibility argument accepted that relies purely on features.
- `personas/tech-lead.md`: 18-month AI replication test added as required question. Technical moat question added.
- `personas/compliance.md`: New persona — post-2025 posture, no longer defaults to "avoid the U.S.", mandatory crypto-forward jurisdiction mapping, strict citation requirements.
- `templates/01-idea-brief.md`: Product Shape Disambiguation section added; 3 new strategic signals (AI replication test, embedded knowledge, 18-month durability).
- `templates/02.3-quick-business-case.md`: AI displacement risk sub-section added (4-question framework).
- `templates/02.7-shark-tank-memo.md`: Compliance added as backstop author for regulatory/legal section.
- `workflows/idea-to-poc.md`: Product shape disambiguation required at Step 1. DA now checks product shape at Step 2 and may consult Compliance. AI capability event added as revalidation trigger type.

**Replayed from**: Step 1 (template drift backfill) and Step 2 (targeted persona re-run)

**What was done**:
1. `01-idea-brief.md` — backfilled Product Shape Disambiguation section and 3 new strategic signals (template drift, no debate re-run)
2. Step 2 — re-ran DA, CPO, and Tech Lead through new AI displacement lenses (see debate section below)
3. `02.3-quick-business-case.md` — backfilled AI displacement risk section (template drift + updated analysis from Step 2 re-run)

---

### Step 2 Re-run — AI Displacement Risk Check (2026-02-25)

**Trigger**: Updated DA, CPO, and Tech Lead personas. New AI displacement risk questions and red lines not applied in original Step 2 debate (2026-02-16).

**Participating personas**: Devil's Advocate (mandatory, first), CPO, Tech Lead

---

#### Devil's Advocate — AI Displacement Risk

**Question 1: Could a competent dev agency with agentic tooling build a working version of this in weeks?**

Yes — the code. No — the product.

A dev agency can replicate the smart contract mechanism (staking, slashing, scoring, oracle) in 2–4 weeks. The code is open-sourceable and the patterns are well-understood. But the code is not what this product sells. The product sells: (a) stake-backed ratings from Risk Managers with skin in the game, and (b) the credibility that comes from a network with track records. A new entrant starting from deployed code starts with zero staked capital, zero Risk Manager track records, and zero credibility. Those take months to accumulate. The mechanism is copyable; the network is not.

**Assessment**: Low displacement risk on this dimension. The product is not defensible because the code is hard to build — it's defensible because the value accumulates in a way code doesn't capture.

**Question 2: Where does the value live — in features, or in embedded knowledge?**

Embedded knowledge. Specifically:
- Risk Manager track records (who rated which protocols, with how much stake, with what historical accuracy — this is a proprietary reputation dataset that compounds over time)
- Aggregate staked capital (functions as a credibility signal: the more capital behind ratings, the more users trust them — self-reinforcing)
- Network effects of a two-sided marketplace (more Risk Managers → better coverage → more consumers → more fee revenue → more Risk Managers)

The features — the dashboard, the staking form, the scoring display, the oracle — are commodity components. They are not the product; they are the interface to the product.

**Assessment**: Value is in embedded knowledge. This is a strong answer. Features-as-moat would be disqualifying; accumulated reputation-as-moat is not.

**Question 3: Could the target customer commission a custom build for less than our subscription cost?**

A DeFi protocol could commission a custom internal rating system for less than $500–$2K/month. They'd get working software. They would not get:
- A network of Risk Managers with proven track records and staked capital behind their ratings
- The external credibility signal that stake-backed ratings from an independent platform carry
- Any financial accountability — internal ratings have no slashing mechanism because the team is already paid

The customer is not paying for the software. They're paying for the network and the credibility it carries. A custom build cannot replicate that. The question conflates code delivery with product delivery.

**Assessment**: Low displacement risk. The product's pricing power comes from the network, not the software.

**Question 4: 18-month test — will this still be above the AI replication line?**

Honest assessment: **Likely, with a named risk vector.**

AI is rapidly improving at smart contract vulnerability detection (Immunefi, Certora, and multiple research labs are deploying AI for code analysis). Within 18 months, AI may approach human-level smart contract auditing quality at near-zero marginal cost. If this happens, it compresses the analytical value of human Risk Manager assessments.

However — and this is the critical structural point — the product's moat is not analytical quality. It is financial accountability. An AI cannot stake capital. An AI cannot be slashed. The staking/slashing mechanism is specifically AI-resistant: the product's credibility comes from the fact that the rater loses money if wrong, not from the sophistication of the analysis. Even if AI produces better protocol analysis for free, users who want *accountable* analysis — where someone has money on the line — must still use this platform.

**Assumption stated**: The product remains above the line as long as users value financial accountability (skin-in-the-game) in addition to analytical quality. This is falsified if: AI produces broadly trusted, free protocol risk analysis AND users no longer care who backs it financially — i.e., analytical quality alone is sufficient for their decision-making. This is a plausible but medium-probability 18-month scenario.

**Assessment**: Likely above the line. Risk vector is named and specific. Does not constitute a disqualifying signal at this stage — it is a monitoring item.

**DA Red Line Check**: Can the team articulate where the value is embedded?

Yes: Risk Manager track records, aggregate staked capital, two-sided marketplace network effects. These are not features — they are time-accumulated, economically-locked assets. The mechanism requires human economic skin in the game, which AI cannot replicate.

**DA Verdict**: **Pass.** No AI displacement blocker. Named risk vector (AI closes analytical quality gap) is real but not disqualifying in an 18-month horizon given the financial accountability moat. Must be monitored as an ongoing condition: if a frontier model release produces broadly trusted, free smart contract risk analysis, trigger an immediate AI capability revalidation.

---

#### CPO — Embedded Knowledge and AI Replication Line

**Where does the value live?**

The value is in embedded knowledge: the reputation dataset (Risk Manager → protocol → stake → outcome history), the aggregate staked capital flywheel, and the network effects of the two-sided marketplace. These are not features — they are accumulated, time-locked assets that a competitor cannot shortcut with capital or engineering effort alone. First-mover advantage in a marketplace compounds specifically because this dataset must be earned, not bought.

**Is this above the AI replication line?**

Yes, structurally. The key insight: AI can improve analytical quality, but it cannot provide financial accountability. Our product's value proposition is explicitly that the rater has money on the line — not that the rater is smarter than an algorithm. This is a deliberately AI-resistant positioning. If AI improves to the point where analytical quality is free and abundant, we are the platform that still offers *accountable* analysis. That's a different product, not a weaker one.

**Defensibility argument**:

The defensibility argument does not rely on features. It relies on:
1. Accumulated Risk Manager track records (proprietary dataset, takes years to build)
2. Staked capital network effects (credibility compounds with scale)
3. Financial accountability mechanism (structurally AI-resistant)

This passes the CPO red line: the defensibility argument names what is embedded — reputation data, staked capital, and a mechanism that requires human economic participation — not features.

**CPO Verdict**: **Confirmed.** Original Step 2 support stands and is reinforced by the AI displacement lens. The product is specifically positioned to remain above the line even as AI closes the analytical quality gap.

---

#### Tech Lead — 18-Month AI Replication Test

**Will this product still be above the AI replication line in 18 months?**

Focusing on the technical dimension: what parts of the product are AI-replicable and what parts are not?

- **AI-replicable**: Smart contract vulnerability scanning (already competitive, improving fast). Risk scoring algorithms. Protocol TVL trend analysis. Quantitative risk metrics.
- **Not AI-replicable**: Staked capital (requires economic commitment by a human or organisation). Slashing (requires an economic counterparty with assets at risk). Risk Manager reputation history (requires accumulated on-chain track record).

The technical moat is not in the smart contract code — that's open-sourceable and pattern-replicable. The technical moat is in the indexed reputation data: the historical mapping of Risk Manager → protocol → stake amount → rating → outcome. This is a proprietary dataset that grows with every rating and every slashing event. After 18 months of operation, this dataset cannot be replicated by a new entrant regardless of AI capability.

**18-month trajectory**: AI will improve at smart contract analysis. This makes the analytical input to a rating cheaper to produce, which could: (a) attract more Risk Managers (lower cost to produce a rating → lower required return → more supply), or (b) commoditise the analytical layer and shift the value entirely to the accountability layer. Either outcome is acceptable. The product remains above the line.

**Architecture note**: The tech spec (Step 7) should explicitly design for data durability — the reputation dataset must be indexed and queryable in a way that makes it a durable, portable asset, not just a side-effect of on-chain transactions. This is a design requirement, not just a nice-to-have.

**Tech Lead Verdict**: **Confirmed.** Technical moat is in the reputation dataset, not the code. 18-month durability: Likely. Architecture must treat the reputation dataset as a first-class product asset (add to Step 7 requirements).

---

#### Step 2 Re-run — Synthesis

All three personas confirm the original Step 2 debate verdict under the new AI displacement lenses:

- DA passes the product with no blockers. Named risk vector (AI closes analytical quality gap and users no longer care about accountability) is real but medium-probability in an 18-month horizon. Monitoring condition added.
- CPO confirms defensibility argument is based on embedded knowledge (reputation data, staked capital, network effects), not features. Passes new red line.
- Tech Lead confirms technical moat is in the reputation dataset, not the code. Adds architecture requirement: treat reputation dataset as a first-class product asset.

**New monitoring condition** (carries forward to Step 5 and beyond): Track frontier model releases for smart contract analysis capability. If a model release produces broadly trusted, free protocol risk analysis, trigger an immediate AI capability revalidation per the updated `workflows/idea-to-poc.md` protocol.

**New Step 7 requirement**: Reputation dataset must be indexed as a durable, queryable, first-class product asset — not incidentally reconstructable from on-chain events.

**Gate status**: Still Conditional. All original Step 2 conditions remain resolved (see original debate record). No new blockers raised. Project continues at Step 2.5.

---

## Revalidation — 2026-03-04

**Trigger**: Templates and workflow updated (commit `b5b1da2d` — "Enhance project evaluation templates and workflows"). Changed files: `templates/02.3-quick-business-case.md`, `templates/02.7-shark-tank-memo.md`, `workflows/idea-to-poc.md`. No company context or persona changes.

**Replayed from**: N/A — template drift only. No debates re-run. Step 2.3 content remains valid; missing sections backfilled from updated template.

**Key changes in output**:

- `02.3-quick-business-case.md` — five new sections added:
  1. **Market Structure**: Market classified as Emerging. Exponential.fi identified as the credible pivot threat. Entry strategy: first-mover advantage, speed matters. Evidence: Medium.
  2. **MOAT Analysis table** (replaces "Defensibility" paragraph): 7-type structured assessment. Primary moat: network effects (Strong). Secondary: domain expertise (Strong). Data moat starts Weak, compounds to Strong over time. Regulatory positioning: None (active liability). Evidence: Medium.
  3. **CAC likelihood**: Channel = direct B2B outreach to known DeFi protocol teams. Confidence: Medium. DATA GAP flagged: no comparable B2B DeFi risk platform CAC data published.
  4. **2 new scorecard dimensions**: Capital Efficiency scored 4/Medium conviction (lean build, 95%+ margin, 1–2 month payback). Competitive Intensity scored 3/Medium conviction (no dominant player in specific category; Exponential is the threat if they pivot).
  5. **Conviction ratings on all 6 dimensions**: Demand Confidence Low; Strategic Leverage High; Revenue Velocity Medium; Competitive Window Medium; Capital Efficiency Medium; Competitive Intensity Medium.

- **Classification**: Conditional — confirmed unchanged. No conviction adjustment triggered (only 1 dimension at Low; rule requires 2+ Low or any Insufficient).

- `status.json` — schema updated to 6-dimension format (added `capital_efficiency: 4`, `competitive_intensity: 3`, full `conviction` object, `conviction_adjustment: false`). Total score updated from 12 to 19.

**What's different vs. previous version**: The MOAT analysis is now structured and explicit where it was previously a single defensibility paragraph. The scorecard is now 6 dimensions (was 4) with conviction ratings. The Shark Tank panel will have materially more context when 02.7 runs — particularly the explicit MOAT table and the Low conviction flag on Demand Confidence.
