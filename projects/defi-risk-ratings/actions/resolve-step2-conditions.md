---
title: "Action Pack: Resolve Step 2 Conditions"
---

# Action Pack: Resolve Step 2 Conditions

> **Project**: defi-risk-ratings\
> **Pipeline step**: Step 2 — Problem Statement (gate conditions)\
> **Generated**: 2026-02-16\
> **Deadline**: 2026-03-02\
> **Time-box**: 2 weeks — the compliance inquiry is the critical path item. If the compliance resource cannot provide a preliminary opinion within 2 weeks, escalate.\
> **Mid-point check-in**: 2026-02-23\
> **Status**: All 4 conditions resolved. Ready to advance to Step 2.5 (Demand Validation).

---

## Objective

Resolve the four conditions from the Step 2 debate gate so the project can advance to Step 2.5 (Demand Validation). The most critical item is the compliance assessment — this is a potential blocker for the entire project and must be started immediately. The remaining three items (revenue model, slashing scope, Risk Manager eligibility) can be resolved by the product team in parallel.

---

## Context for the Team

We're building an on-chain collaborative risk rating platform for DeFi protocols, where independent analysts ("Risk Managers") stake capital behind their risk scores and get slashed if a risk event materialises. The Step 2 debate surfaced strong support from all personas but flagged regulatory classification as the key unknown — a platform publishing risk scores for financial protocols may trigger credit rating agency or investment advice regulations depending on jurisdiction and product framing. This action pack drives the compliance inquiry and three product design decisions that must be made before we can start demand validation.

---

## Tasks

### Task 1: Compliance Resource — CRA / Investment Advice Classification

| | |
|---|---|
| **Priority** | 1 — highest. This is the critical path item and a potential project blocker. |
| **Owner** | |
| **Deadline** | 2026-03-02 |
| **Purpose** | Determine whether the product requires CRA registration (EU: EC 1060/2009, US: NRSRO) or triggers investment advice classification (EU: MiFID II, US: Investment Advisers Act). |
| **Definition of done** | Written preliminary opinion from compliance resource covering: (a) CRA classification risk and recommended mitigation, (b) investment advice classification risk and recommended product framing, (c) recommended launch jurisdiction(s) with lowest regulatory friction. |

**Instructions**:

1. Brief the compliance resource using this action pack and the project's `02-problem-statement.md`.
2. Ask them to assess the following specific questions:
   - Does a platform that aggregates and displays crowd-sourced risk scores for DeFi protocols fall under CRA regulation in the EU or NRSRO registration in the US?
   - What is the distinction between "data aggregation / information provision" and "credit rating" in the context of DeFi protocol risk scores?
   - Does presenting risk scores alongside specific protocols constitute investment advice under MiFID II or the Investment Advisers Act?
   - Would operating the platform from a jurisdiction without CRA regulation for DeFi (e.g., UAE, Cayman Islands, Singapore) reduce exposure — and is this a viable path?
   - Does the "decentralised protocol" framing (on-chain scoring, permissionless participation) provide any regulatory shelter, or does operating the frontend/methodology negate this?
3. Request a preliminary opinion — not a full legal memo. The team needs enough clarity to proceed or pivot, not a watertight legal defence.
4. If the compliance resource identifies a hard blocker in all target jurisdictions, escalate immediately — do not wait for the deadline.

**Draft material**: N/A — this is a professional engagement, not outreach.

**Results** (filled in by team — 2026-02-16):

- Status: [x] Done
- CRA classification risk: **Does not apply.** External counsel opinion confirms CRA/NRSRO classification does not apply to this product.
- Investment advice classification risk: **Does not apply.** External counsel opinion confirms investment advice classification does not apply.
- Recommended jurisdiction(s): **BVI** — legal entity wrapper for website + smart contract deployer. MSA with company to operate the website on its behalf.
- Hard blockers identified: **None.**
- Recommended product framing: BVI legal entity operates the platform. Company provides operational services under MSA.

---

### Task 2: Define Revenue Model for MVP

| | |
|---|---|
| **Priority** | 2 |
| **Owner** | |
| **Deadline** | 2026-02-23 |
| **Purpose** | Lock in one specific revenue mechanism for MVP and sketch unit economics. |
| **Definition of done** | One-page doc naming the revenue model, the fee structure, and back-of-envelope unit economics at 50 and 500 Risk Managers. |

**Instructions**:

1. CPO's recommendation from the debate: **protocol-level take rate on staking rewards** (e.g., 10% of yield distributed to Risk Managers). This means rating access is free (maximises adoption), and the platform earns from the staking economics.
2. Evaluate this model against the alternative (rating access fee / subscription):
   - Take-rate model: revenue scales with staking volume, not user count. Risk: revenue = zero if Risk Managers don't stake enough. Advantage: no adoption friction for consumers.
   - Access fee model: revenue scales with consumer count. Risk: paywall limits adoption in a market that expects free data. Advantage: revenue is less dependent on supply-side participation.
3. Pick one. Sketch unit economics:
   - At 50 Risk Managers staking an average of $5K each ($250K total staked), with an average 8% staking yield and a 10% protocol take: ~$2K/year protocol revenue. **This is very low** — flag if the take-rate model doesn't work at realistic early volumes.
   - At 500 Risk Managers staking an average of $10K each ($5M total staked): ~$40K/year. Still modest.
   - Consider whether a hybrid model (take-rate + premium API access for B2B integrations) is justifiable at MVP.
4. Write it up. Bring back to the bot for debate log entry.

**Results** (filled in by DeFi Expert persona — 2026-02-16):

- Status: [x] Done
- Revenue model chosen: **Hybrid — three streams**
  1. **Free public scores** (aggregated risk tiers) — drives adoption, creates data moat, avoids paywall friction
  2. **Premium API / B2B integration** ($500–$2,000/month per protocol partner) — protocols embed risk scores in their UIs. **This is the primary MVP revenue stream.** At 5 integrations x $1K/month = $60K/year. Modest but real and meets revenue-at-launch.
  3. **Protocol take-rate on staking rewards** (5–10%) — secondary stream, grows with TVL but doesn't carry the business early. At $250K staked x 8% yield x 10% take = ~$2K/year. At $5M staked = ~$40K/year. Meaningful only at scale.
- Unit economics sketch:
  - MVP target: 5 B2B integrations + 50 Risk Managers staking avg $5K = ~$62K/year revenue
  - Growth target (12 months): 20 integrations + 500 Risk Managers staking avg $10K = ~$280K/year
  - Margin: high (infrastructure cost is smart contract deployment + indexer + frontend hosting)
- Concerns / alternatives considered:
  - Pure take-rate model rejected — the action pack's own maths show it produces ~$2K/year at realistic MVP staking volumes. Non-viable as sole revenue stream.
  - Pure access-fee model rejected — paywall on risk data limits adoption in a market where DefiSafety, L2Beat, and DefiLlama provide risk info for free. Adoption friction kills the network effect.
  - Hybrid preserves free consumer adoption (network effect) while monetising the data asset through B2B channels where protocols have budget and willingness to pay (comparable: Gauntlet charges $500K+/year for risk management services to protocols).
  - **Open question**: yield source for Risk Manager staking rewards must be defined. If rewards come from protocol treasury emissions, that's unsustainable. Recommended: rewards funded by a combination of (a) B2B integration revenue share and (b) rating consumer tips/boosts (optional). For POC on testnet, this is simulated — but the economic model must be defined before mainnet.

---

### Task 3: Scope Slashing to Smart Contract Exploits + Define Risk Event

| | |
|---|---|
| **Priority** | 3 |
| **Owner** | |
| **Deadline** | 2026-02-23 |
| **Purpose** | Define exactly what constitutes a slashable "risk event" for the POC, scoped to smart contract exploits only. |
| **Definition of done** | Written definition of a slashable risk event with: (a) trigger criteria, (b) evidence required, (c) challenge/dispute window, (d) slashing percentage. |

**Instructions**:

1. Per PM's recommendation: scope to **smart contract exploits only** for POC. Rug pulls, economic exploits, and slow-motion failures are v2.
2. Define a smart contract exploit for slashing purposes. Proposed criteria:
   - A protocol's smart contract(s) are exploited, resulting in loss of user funds
   - The exploit is verifiable on-chain (e.g., abnormal fund outflows, known exploit signatures)
   - The exploit is reported and unchallenged within a 7-day challenge period
3. Define the evidence standard: What on-chain data must be present? Who can submit an exploit report? Is there a minimum loss threshold?
4. Define the slashing mechanics:
   - What percentage of a Risk Manager's stake is slashed? (Proposal: 50% for a "Safe" or "Low Risk" rating on a protocol that was exploited)
   - Does slashing scale with the severity of the exploit or the confidence of the rating?
   - Where do slashed funds go? (Proposal: to a compensation pool for affected rating consumers, or burned)
5. Define the challenge/dispute window: 7 days from exploit report to slashing execution. During this window, Risk Managers can contest whether the event qualifies as a smart contract exploit (vs. a governance decision, planned migration, etc.).
6. Tech Lead's POC design: multisig-administered oracle. A small committee (3-of-5 multisig) validates exploit reports and triggers slashing. Fully decentralised oracle is v2.

**Results** (filled in by DeFi Expert persona — 2026-02-16):

- Status: [x] Done
- Risk event definition:
  - **Trigger**: Loss of user funds from a smart contract vulnerability (reentrancy, access control bypass, logic bug, flash loan exploit)
  - **Evidence required**: On-chain tx hash(es) showing abnormal fund outflows + post-mortem from the protocol team, a security firm, or verified on-chain analysis
  - **Minimum loss threshold**: $100K (below this, dispute overhead isn't worth it)
  - **Exclusions for POC**: Governance decisions, planned migrations, oracle failures (too ambiguous for v1), depegs, market-driven liquidations. These are v2 categories.
- Slashing mechanics:
  - Risk Managers who rated the exploited protocol as "Low Risk" or "Safe" within 30 days prior to the exploit: **50% of their stake on that specific rating is slashed**
  - Risk Managers who rated it "Medium Risk" or higher: **no slash** (they flagged elevated risk, even if they didn't predict the specific vector)
  - Slashed fund distribution: 50% to a protocol insurance/compensation pool, 50% redistributed to Risk Managers who correctly rated the protocol as "High Risk"
  - This creates a direct financial reward for accurate risk identification — not just avoidance of loss
- Challenge/dispute process:
  1. Anyone can submit an exploit report with on-chain evidence (tx hashes, fund flow analysis)
  2. 3-of-5 multisig ("Slashing Committee") validates whether the event meets the smart contract exploit definition
  3. 7-day challenge window — affected Risk Managers can contest with counter-evidence (e.g., "this was a governance decision, not an exploit")
  4. After challenge window: multisig executes or rejects the slash. Decision is final for POC. Decentralised appeals process is v2.
  5. All decisions logged on-chain for full transparency
- **Additional recommendation — Coverage Bounties** (addresses blue-chip-only gaming problem):
  - Without intervention, the rational strategy for Risk Managers is to only rate blue-chip protocols (Aave, Lido, Uniswap) that are extremely unlikely to be exploited — collect rewards, never face slashing. This makes the platform useless for its actual purpose.
  - Solution: allocate a portion of staking rewards as bonus yield for covering protocols with fewer than N existing ratings. Newer/riskier protocols = higher coverage bounty multiplier (2x–3x rewards).
  - This mirrors liquidity mining incentives directing capital to thin pools — same pattern, applied to analyst attention.
  - EigenLayer uses a similar concept with AVS incentives to attract operators to newer services.

---

### Task 4: Define Risk Manager Eligibility Criteria

| | |
|---|---|
| **Priority** | 4 |
| **Owner** | |
| **Deadline** | 2026-02-23 |
| **Purpose** | Decide whether Risk Manager participation is open (permissionless) or gated, and define the minimum requirements. |
| **Definition of done** | Written eligibility criteria for Risk Managers at POC launch, with rationale for the open/gated decision. |

**Instructions**:

1. Two options to evaluate:
   - **Open (permissionless)**: Anyone can stake and rate. Quality is ensured by economic incentives (bad raters get slashed). Pro: maximises supply, aligns with DeFi ethos. Con: possible Sybil attacks, low-quality early ratings, regulatory risk (harder to argue "professional information service" if anyone can rate).
   - **Gated**: Curated initial cohort (e.g., invited security researchers, former auditors, known DeFi analysts). Quality is ensured by selection + economics. Pro: higher initial quality, easier to bootstrap, stronger regulatory positioning. Con: limits supply, feels centralised.
2. PM's and CPO's recommendation from the debate: for POC, **start gated** with a curated cohort of 10–20 Risk Managers. Open up permissionlessly once the scoring methodology and slashing mechanics are battle-tested.
3. Define the gating criteria for POC:
   - Who qualifies? (e.g., verifiable security audit experience, published DeFi research, bug bounty track record)
   - How are they onboarded? (Application form, team review, or invitation-only?)
   - Is there a minimum stake amount? (Proposal: $1K minimum to ensure meaningful skin in the game)
4. Plan the transition to permissionless participation (v2).

**Results** (filled in by DeFi Expert persona — 2026-02-16):

- Status: [x] Done
- Open or gated: **Gated for POC, permissionless at v2**
- Eligibility criteria:
  - Invitation-only from three sourcing pools:
    1. **Independent security researchers** with public audit or bug bounty track records (Immunefi leaderboard is a strong sourcing list — these people already stake reputation on vulnerability findings)
    2. **DeFi analysts** with published research (Mirror, Substack, Dune dashboards with meaningful traction)
    3. **Former/current auditors** from recognised firms willing to participate (pseudonymous or named)
  - Target: 10–20 Risk Managers for POC cohort
  - Maximum initial ratings per Risk Manager: 10 protocols (prevents spreading too thin and producing low-quality assessments)
  - No KYC for POC (testnet only) — KYC decision deferred to mainnet launch, contingent on Task 1 compliance opinion
- Minimum stake: **$2K per rating** (not $1K as originally proposed — $1K doesn't create enough pain to be credible. If a Risk Manager is rating a protocol with $50M TVL, their $1K stake signals nothing. $2K is still low but more meaningful at POC scale.)
- Transition plan to open:
  1. Build a reputation score during gated phase based on: rating accuracy history, time-weighted, stake-size-weighted
  2. Open permissionless entry after POC phase (target: 6 months post-launch) once slashing mechanics are battle-tested
  3. New permissionless entrants must stake **2x minimum** ($4K per rating) until they build a track record (50+ ratings over 6+ months)
  4. Graduated slashing for new entrants: 25% slash rate ramping to full 50% over 90 days — reduces barrier to entry without eliminating accountability
  5. Reputation score becomes the primary trust signal for rating consumers (visible on each rating: "This Risk Manager has a 94% accuracy rate over 8 months with $40K total staked")

---

## Conditions Tracker

Outstanding conditions from the Step 2 gate that this action pack resolves.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 1 | Compliance resource provides preliminary opinion on CRA/NRSRO and investment advice classification | Step 2 — DA | Compliance / External Counsel | **Resolved** | No legal blockers. CRA/NRSRO and investment advice classification do not apply. BVI entity wrapper + MSA structure recommended. |
| 2 | Revenue model narrowed to one specific mechanism with unit economics sketch | Step 2 — CPO | DeFi Expert | **Resolved** | Hybrid model: free public scores + B2B API ($500–$2K/mo) + staking take-rate (5–10%). See Task 2 results. |
| 3 | Slashing scoped to smart contract exploits only; risk event defined | Step 2 — PM | DeFi Expert | **Resolved** | Smart contract exploits only, $100K min threshold, 50% slash, 7-day challenge, multisig oracle. Coverage bounties added. See Task 3 results. |
| 4 | Risk Manager eligibility criteria defined (open vs. gated) | Step 2 — PM | DeFi Expert | **Resolved** | Gated POC (10–20 invited), $2K min stake, permissionless v2 with reputation system. See Task 4 results. |

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] Compliance resource has provided a preliminary opinion (Task 1) — or has identified a hard blocker that requires escalation
- [ ] Revenue model is chosen with unit economics sketched (Task 2)
- [ ] Slashable risk event is defined with trigger criteria and mechanics (Task 3)
- [ ] Risk Manager eligibility criteria are defined (Task 4)
- [ ] All tasks have results recorded (even if the result is "no signal")
- [ ] All conditions in the tracker above are either resolved or escalated with a stated reason

**If gate criteria are not met**: Do not force it. Record what you found and escalate to the bot — weak signal is itself a signal and should be discussed before proceeding.

---

## Mid-Point Check-in

At 2026-02-23, check in with the bot. Report:

- Which tasks are done, in progress, or not started
- Any early signal (positive or negative) from the compliance inquiry
- Any blockers or surprises

The bot will assess whether:
- Signal is already strong enough to proceed early
- The approach needs adjusting
- The pack is on track

**Don't wait until the deadline to surface problems.** If the compliance resource flags a hard blocker after day 2, the team should know immediately.

---

## Handback

When this action pack is complete (or the deadline is reached), bring the results back to the bot (paste them or point to this file). The bot will:

1. Log the results in `debate-log.md`
2. Assess whether the gate criteria are met
3. Either advance the pipeline to Step 2.5 or flag what's missing
4. If the time-box expired without meeting gate criteria, assess whether to adjust, extend, or escalate

---

_Generated by PM Bot from `templates/action-pack.md`_
