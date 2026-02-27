---
title: "Action Pack: Demand Validation — DeFi Risk Ratings"
---

# Action Pack: Demand Validation — DeFi Risk Ratings

> **Project**: defi-risk-ratings\
> **Pipeline step**: Step 2.5 — Demand Validation\
> **Generated**: 2026-02-16\
> **Deadline**: 2026-03-02\
> **Time-box**: 2 weeks — if the team can't generate demand signal in this window, that's a data point.\
> **Mid-point check-in**: 2026-02-23\
> **Status**: Not started

---

## Objective

Determine whether (a) DeFi users would actively use stake-backed risk ratings before deploying capital and (b) DeFi protocols would pay to integrate risk scores into their UIs. This is a two-sided marketplace — we need signal from both sides. The strongest signal is a protocol expressing willingness to pay for API access; the minimum viable signal is engaged conversation with active DeFi allocators confirming this would change their behaviour.

---

## Context for the Team

We're building an on-chain risk rating platform where independent analysts ("Risk Managers") stake capital behind their protocol risk assessments and get slashed if an exploit occurs. The Step 2 debate validated the problem (incentive-misaligned risk info in DeFi) and resolved key design decisions: slashing scoped to smart contract exploits, gated Risk Manager cohort, hybrid revenue model with B2B API as primary MVP revenue. Legal structure is a BVI entity — no CRA/investment advice blockers. Now we need real-world signal before investing in full spec work.

**Two audiences to validate:**
1. **Rating consumers** (Segment 2 — crypto-native DeFi power users): Would they check risk scores before deploying capital?
2. **B2B protocol partners** (Segment 6): Would they pay $500–$2K/month to embed risk scores in their UI?

---

## Tasks

### Task 1: Design Partner Outreach — DeFi Protocols (B2B)

| | |
|---|---|
| **Priority** | 1 — highest. This is the primary MVP revenue stream. A protocol expressing willingness to pay is the single strongest signal we can get. |
| **Owner** | |
| **Deadline** | 2026-03-02 |
| **Purpose** | Test whether DeFi protocols would pay to integrate third-party, stake-backed risk scores into their UIs. |
| **Definition of done** | 5+ protocol conversations completed. At least 3 with explicit interest signal (verbal "we'd use this" or stronger). |

**Instructions**:

1. Identify 8–10 target protocols across these categories:
   - **Lending protocols** (Aave, Compound, Morpho, Euler) — risk scores are directly relevant to their users' collateral decisions
   - **Aggregators/dashboards** (DeBank, Zapper, DeFiLlama) — already display protocol info, risk scores are a natural add
   - **DEX aggregators** (1inch, Paraswap, CoW Swap) — could surface risk alongside route options
   - **Yield aggregators** (Yearn, Beefy) — risk is the #1 user concern for yield strategies
2. Reach out to BD/partnership contacts at each. Use the pitch below.
3. Ask these specific questions:
   - Do your users ask about protocol risk before depositing? How do you handle that today?
   - Would you embed a third-party risk score in your UI if it was stake-backed (analysts have skin in the game)?
   - What would you pay for an API that provides continuously updated, stake-backed risk ratings? (Anchor: $500–$2K/month)
   - What would make you say no?
4. Record responses verbatim where possible. "Interested" is not enough — we need specifics on what they'd pay and why.

**Draft material**:

> **Outreach pitch (adapt per protocol)**:
>
> We're building an on-chain risk rating platform for DeFi protocols. Unlike static audits, our ratings are continuously updated by independent analysts who stake their own capital behind their assessments — if they rate a protocol as safe and it gets exploited, they get slashed. Think "skin-in-the-game Moody's for DeFi."
>
> We're exploring offering this as an API/widget that protocols can embed in their UIs — so your users see a live, stake-backed risk score before they deposit. Early pricing is $500–$2K/month depending on integration depth.
>
> Would this be useful for your users? We're in validation — happy to jump on a 15-min call to get your take on whether this solves a real problem for your platform.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Protocols contacted: ___
- Conversations completed: ___
- Key quotes / interest signals: ___
- Willingness to pay signals: ___
- Objections / concerns raised: ___

---

### Task 2: DeFi User Conversations — Rating Consumers

| | |
|---|---|
| **Priority** | 2 |
| **Owner** | |
| **Deadline** | 2026-02-27 |
| **Purpose** | Test whether active DeFi allocators would use stake-backed risk scores and whether it would change their deployment behaviour. |
| **Definition of done** | 5+ conversations with active DeFi users (holding $10K+ across protocols). At least 3 with explicit "I would use this" signal. |

**Instructions**:

1. Identify 8–10 active DeFi users to speak with. Sources:
   - Existing network within the company (DeFi team, trading desk contacts)
   - Active community members from Discord/Telegram channels of protocols we have relationships with
   - DeFi Twitter/CT users who post about risk, exploits, or due diligence
   - Immunefi bug bounty participants (these are also potential Risk Managers — dual signal)
2. Run a 15–20 minute structured conversation. Key questions:
   - How do you currently assess risk before deploying capital to a new protocol? (Open — don't lead)
   - Have you ever lost funds in a protocol exploit or rug pull? What happened?
   - What sources do you currently use for risk info? (Audits, CT, DefiSafety, Exponential, L2Beat, other?)
   - What's missing from what exists today?
   - If there was a platform where independent analysts staked their own money behind their risk ratings — so they lose capital if they miss a risk — would you check it before deploying? Would it change your allocation?
   - Would you pay for access, or would you expect it to be free? If paid, what's it worth? (Monthly, per-query, etc.)
3. Record verbatim quotes — especially anything that reveals behaviour, not just opinion.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Conversations completed: ___
- Current risk assessment methods used: ___
- Key quotes: ___
- Willingness to use: ___
- Willingness to pay: ___
- Surprises: ___

---

### Task 3: Community Signal — Crypto Twitter / DeFi Forums

| | |
|---|---|
| **Priority** | 3 |
| **Owner** | |
| **Deadline** | 2026-02-25 |
| **Purpose** | Test whether the DeFi community engages with the problem/solution framing at scale. Low-cost, fast signal. |
| **Definition of done** | 2+ posts published across CT, Reddit (r/defi, r/ethereum), or DeFi Discord/Telegram communities. Engagement tracked. |

**Instructions**:

1. Post a problem-first framing (not a product announcement) on 2–3 channels. Goal: see if the community recognises the problem and engages with the solution concept.
2. Suggested channels:
   - Crypto Twitter (from a personal or company account with DeFi credibility)
   - Reddit: r/defi, r/ethereum, r/CryptoCurrency
   - DeFi-focused Discord servers or Telegram groups the team already participates in
3. Use the draft posts below — adapt for tone of each platform.
4. Track: likes, retweets, comments, DMs, "I would use this" responses, objections.

**Draft material**:

> **Twitter/X thread (draft)**:
>
> Hot take: DeFi audit reports are the credit ratings of 2008.
>
> Auditors get paid upfront. If the protocol gets exploited a month later, the auditor keeps their fee. No clawback, no penalty, no skin in the game.
>
> $5.8B+ lost to DeFi exploits. How many audited protocols were in that number?
>
> What if risk analysts had to stake their own money behind their ratings? Rate a protocol as "safe" → earn staking rewards. Miss a vulnerability that gets exploited → your stake gets slashed.
>
> Skin-in-the-game risk ratings for DeFi. Would you trust this more than a static audit report?
>
> Genuinely want to know — would this change how you allocate?

> **Reddit post (draft — r/defi)**:
>
> **Title**: Would you trust DeFi risk ratings more if the analysts had their own money on the line?
>
> Current state: audit firms produce one-off reports, get paid regardless of outcome, and have zero financial accountability if they miss something. Meanwhile we've lost $5.8B+ to exploits.
>
> Concept: a platform where independent risk analysts stake capital behind their protocol risk ratings. Accurate ratings → rewards. Miss a risk that materialises → slashed.
>
> Think of it as "prediction markets for protocol safety" — except the predictors lose real money when they're wrong.
>
> Questions for the community:\
> 1. Would you check a stake-backed risk score before deploying to a new protocol?\
> 2. What would make you trust this more than existing tools (DefiSafety, audit reports, CT opinions)?\
> 3. Would you pay for this, or expect it to be free?
>
> Not selling anything — genuinely validating whether this solves a real problem for people who manage DeFi positions.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Posts published (with links): ___
- Engagement numbers: ___
- Key comments / quotes: ___
- Sentiment: ___

---

### Task 4: Supply-Side Signal — Risk Manager Interest

| | |
|---|---|
| **Priority** | 4 |
| **Owner** | |
| **Deadline** | 2026-03-02 |
| **Purpose** | Test whether qualified security researchers / DeFi analysts would participate in a stake-to-rate model. |
| **Definition of done** | 3+ conversations with potential Risk Managers. At least 2 with explicit interest in participating. |

**Instructions**:

1. Identify 5–8 potential Risk Managers from:
   - Immunefi bug bounty leaderboard participants
   - Independent security researchers who publish audits or post-mortems
   - DeFi analysts with published research (Mirror, Substack, Dune)
   - Former auditors from recognised firms
2. Reach out with a direct proposition. Key questions:
   - Would you stake $2K+ of your own capital to back a risk rating on a protocol you've assessed?
   - What slashing conditions would you need to see clearly defined before staking?
   - What reward rate (APY on staked capital) would make this worth your time?
   - Would you prefer to rate protocols you choose, or would you accept "coverage bounties" (higher rewards for rating under-covered protocols)?
   - What's your biggest concern with this model?
3. These conversations also serve as pipeline for the POC cohort — if they're interested, they're potential early participants.

**Draft material**:

> **Outreach to potential Risk Managers (draft)**:
>
> We're building a platform where DeFi risk analysts can monetise their expertise with skin in the game. The model: you stake capital behind your risk assessment of a DeFi protocol. If you're right, you earn staking rewards. If the protocol gets exploited and you rated it as safe, a portion of your stake is slashed.
>
> Think of it as a way to back your research with capital — analysts who are consistently right build a public track record and earn from it.
>
> We're looking for experienced security researchers and DeFi analysts to be part of an initial cohort (10–20 people). $2K minimum stake per rating. Testnet first, mainnet after audit.
>
> Would this interest you? Happy to share the full mechanism design and discuss.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- People contacted: ___
- Conversations completed: ___
- Interest in participating: ___
- Key concerns raised: ___
- Minimum reward expectations: ___
- Potential POC cohort candidates: ___

---

## Conditions Tracker

No outstanding conditions from prior gates — all Step 2 conditions were resolved. This action pack creates its own gate criteria.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| — | All Step 2 conditions resolved | Step 2 gate | — | Resolved | See `actions/resolve-step2-conditions.md` |

---

## Gate Criteria

This action pack is complete when **at least one** of the following is true:

- [ ] 3+ DeFi protocol conversations with explicit interest in paid API integration (Task 1)
- [ ] 3+ DeFi user conversations with explicit "I would change my allocation behaviour based on this" signal (Task 2)
- [ ] 1+ protocol expressing willingness to pay at the proposed price range ($500–$2K/month) (Task 1)
- [ ] 20+ genuine community engagements (comments, DMs, "I'd use this" responses) from target ICP (Task 3)
- [ ] 2+ qualified Risk Manager candidates expressing interest in the stake-to-rate model (Task 4)

**AND:**

- [ ] All tasks have results recorded (even if the result is "no signal")

**If gate criteria are not met**: Do not force it. Record what you found and escalate to the bot — weak signal is itself a signal and should be discussed before proceeding.

---

## Mid-Point Check-in

At 2026-02-23, check in with the bot. Report:

- Which tasks are done, in progress, or not started
- Any early signal (positive or negative) from completed tasks
- Any blockers or surprises

The bot will assess whether:
- Signal is already strong enough to proceed early
- The approach needs adjusting
- The pack is on track

**Don't wait until the deadline to surface problems.** If protocol outreach gets 5 rejections in a row, surface that immediately — it means the pitch or the value prop needs reworking.

---

## Handback

When this action pack is complete (or the deadline is reached), bring the results back to the bot (paste them or point to this file). The bot will:

1. Log the results in `debate-log.md`
2. Assess whether the gate criteria are met
3. Either advance the pipeline to Step 2.7 (Shark Tank Gate) or flag what's missing
4. If the time-box expired without meeting gate criteria, assess whether to adjust, extend, or escalate

---

_Generated by PM Bot from `templates/action-pack.md`_
