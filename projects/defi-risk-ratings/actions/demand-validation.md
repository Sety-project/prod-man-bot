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

> **Competitive-intel update (2026-03-15)**: Three Tier 1/2 competitors were omitted from prior research and materially change how we pitch and validate. Apply before conducting any outreach.
> - **Sherlock Protocol** (Tier 1): Security experts stake behind smart contract audit coverage — staking/slashing mechanism is real and established. Our wedge ("only platform where raters lose money if wrong") needs to be restated: we are the only *ratings* product with staked accountability. Add Sherlock objection prep to all outreach.
> - **Nexus Mutual** (Tier 1): NXM staking/slashing on protocol insurance. Same correction as Sherlock — our wedge is ratings + staking, not staking alone.
> - **ShredPay** (Tier 2): Launched March 11, 2026 — consumer-facing algorithmic risk scores by former OKX legal execs. Now a live competitor in our consumer ratings space.
> See `competitive-intel/pipeline-impact.md` section 0 for the full correction.
>
> **Competitive-intel update (2026-03-13)**: RedStone/Credora live on Morpho (priority B2B target). Chaos Labs $55M Series A. Exponential.fi 20bps conflict-of-interest. These affect Task 1 and Task 2 — notes in each task below.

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

1. Identify 8–10 target protocols. **Prioritise in this order** (updated 2026-03-13 based on competitive-intel):
   - **Priority 1 — Morpho** and Morpho vault curators: Credora/RedStone is already integrated here. This is the single most important conversation. If Morpho curators are satisfied with Credora, we need to know now — before committing to a Morpho-first integration strategy.
   - **Priority 2 — Lending protocols without Credora coverage** (Aave, Compound, Euler, Spark): Most likely to be evaluating or planning risk score integration.
   - **Priority 3 — Aggregators/dashboards** (DeBank, Zapper, DeFiLlama): Already display protocol info, risk scores are a natural add.
   - **Priority 4 — DEX and yield aggregators** (1inch, Yearn, Beefy): Risk is relevant but integration is secondary.
2. Reach out to BD/partnership contacts at each. Use the pitch below.
3. Ask these specific questions:
   - Do your users ask about protocol risk before depositing? How do you handle that today?
   - **Are you currently using or evaluating Credora by RedStone for risk ratings? If so, what would make you consider an alternative?** _(New — critical for Morpho and any protocol that may have already been approached by RedStone)_
   - Would you embed a third-party risk score in your UI if it was stake-backed (analysts have skin in the game)?
   - What would you pay for an API that provides continuously updated, stake-backed risk ratings? (Anchor: $500–$2K/month)
   - What would make you say no?
4. Record responses verbatim where possible. "Interested" is not enough — we need specifics on what they'd pay and why.
5. **If you get a "we already have Credora" response**: don't treat this as a rejection. Ask: "Credora's committee model has no financial skin in the game — the raters aren't accountable if they miss something. Does that matter to you or your users?" This tests whether our wedge lands against a live alternative.

6. **If you get a "we use Sherlock coverage" response**: Sherlock is an audit/coverage product, not a ratings product. Ask: "Sherlock tells you whether the smart contract code was reviewed and whether coverage is backed. It doesn't tell you the protocol's economic risk, governance risk, or give you a score you can display to your users. Would an embeddable, multi-dimensional risk score — where the analyst has skin in the game — be useful alongside Sherlock coverage?"

7. **If you get a "we use Nexus Mutual" response**: Same angle. "Nexus Mutual tells you how much capital is backing protocol coverage — it doesn't produce a risk rating you can act on or display. We produce the ratings layer." Ask: "Do your users understand what Nexus Mutual coverage means, or do they need a more readable risk signal?"

8. **If you get a "we already have ShredPay" or "we're evaluating ShredPay"** (launched March 2026): "ShredPay's algorithm has no skin in the game. Our analysts stake capital behind their assessments and get slashed if wrong. Does the accountability mechanism matter to your users, or just the score?" This tests whether financial accountability is a meaningful differentiator vs. pure algorithmic ratings.

**Draft material**:

> **Outreach pitch (adapt per protocol)**:
>
> We're building an on-chain risk rating platform for DeFi protocols. Unlike static audits — or centralised platforms that earn fees from the protocols they rate — our analysts stake their own capital behind their assessments. If they rate a protocol as safe and it gets exploited, they get slashed. No conflict of interest. No unaccountable opinions.
>
> We're exploring offering this as an API/widget that protocols can embed in their UIs — so your users see a live, stake-backed risk score before they deposit. Early pricing is $500–$2K/month depending on integration depth.
>
> Would this be useful for your users? We're in validation — happy to jump on a 15-min call to get your take on whether this solves a real problem for your platform.
>
> _(Use this angle specifically with Morpho / protocols that may have Credora)_: "You may already have seen Credora's integration via RedStone. Their committee model is an improvement on static audits — but the raters have no financial accountability; they're paid regardless of outcome. We're building the version where raters lose capital if they miss something. We'd love to understand whether that distinction matters to your users."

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

> **Customer language guidance (updated 2026-03-13)**: Research confirmed specific language patterns used by DeFi users. Apply these in interviews:
> - **Lead with**: "audits aren't enough" / "how do you know who to trust?" — let users articulate the gap before introducing our mechanism
> - **Avoid leading with**: "stake-backed" — not yet established as user vocabulary in DeFi risk context; will sound like jargon to non-technical users
> - **Don't assume**: "skin in the game" resonates — test it, don't lead with it
> - **Listen for**: "process quality" (DefiSafety vocabulary), "risk score" (generic, multi-platform), "TVL as trust signal" (users' informal risk proxy) — these tell you which frame the user is already in
> - **Watch for**: evidence that users actually check risk platforms before deploying (currently not validated in research — no evidence found that DeFi users consistently reference Exponential, DefiSafety, or any risk platform before deployment)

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
   - **Immunefi and Code4rena** bug bounty leaderboard participants — natural Risk Manager candidates (independent researchers already monetising security expertise, comfortable with financial accountability) [Source: competitive-intel, 2026-03-11]
   - **Sherlock Watsons** — critical nuance: Watsons are strong candidates for our Risk Manager cohort (credentialed, comfortable with accountability), but they already participate in a competing staking ecosystem. Outreach angle: "We cover the full protocol risk profile — code, economic, governance, token — not just smart contract exploits. Your smart contract expertise is the foundation; our platform lets you rate the full picture and build a public track record beyond audit contests." Do not assume Sherlock participation is a conflict — they may participate in both. But test whether Watsons see our model as complementary or competing.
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
