---
title: "Action Pack: Demand Validation"
---

# Action Pack: Demand Validation

> **Project**: defi-prize-savings\
> **Pipeline step**: Step 2.5 — Demand Validation\
> **Generated**: 2026-02-15\
> **Deadline**: 2026-03-01\
> **Time-box**: 2 weeks — if the team can't generate signal in this window, that's a data point, not a reason to extend. Every week in validation is a week off the build clock if the project gets greenlit.\
> **Mid-point check-in**: 2026-02-22\
> **Status**: Not started

---

## Objective

Validate that crypto-curious retail savers will deposit into a prize-linked savings product — and determine whether User A (crypto-native, already on-chain) or User B (crypto-curious fiat saver) shows stronger demand signal. This directly informs the primary user type decision (Step 2 condition #5) and feeds into the Shark Tank memo at Step 2.7.

---

## Context for the Team

We're testing demand for an on-chain prize-linked savings product — "DeFi Premium Bonds." Users deposit stablecoins, yield goes to a monthly prize pool, principal is always returned. The Step 2 debate validated the problem but surfaced a critical unresolved question: should we build for User A (already holds crypto, understands wallets, wants gamified yield) or User B (has fiat savings, curious about crypto, familiar with Premium Bonds)? User A is faster to build; User B is the larger market. The demand validation needs to test **both** and give us signal on which to prioritise. PoolTogether (functionally identical mechanic) has existed since 2019 and plateaued at ~$40M TVL — we need evidence that our framing reaches users PoolTogether doesn't.

---

## Tasks

> Tasks are listed in priority order — **start with Task 1**. If the team only has bandwidth for one task, do Task 1. The bot orders tasks by signal-per-hour: direct conversations and outreach almost always give better signal faster than landing pages or content. If early tasks give a clear answer, the remaining tasks may become unnecessary.

### Task 1: Design partner outreach

| | |
|---|---|
| **Priority** | 1 — highest signal-per-hour. 5 conversations will tell you more than 500 landing page visits. |
| **Owner** | |
| **Deadline** | 2026-02-22 |
| **Purpose** | Get direct, attributed signal from real people in both user segments on whether they'd deposit, how much, and what would stop them. |
| **Definition of done** | 8+ conversations completed (aim for 4–5 User A, 4–5 User B), each with answers to all 3 core questions documented. At least 3 conversations show explicit strong interest. |

**Instructions**:

1. Identify 10–15 people across both user types:
   - **User A targets**: People who already hold stablecoins or ETH, use DeFi protocols (even casually), active in crypto communities. Look in your network, crypto Discords, DeFi Twitter mutuals.
   - **User B targets**: People with savings accounts (especially UK — Premium Bonds familiarity), crypto-curious but not actively using DeFi. Look in your personal network, UK finance communities, colleagues who've mentioned crypto curiosity.
2. Reach out with the pitch below (adapt to context — don't read it verbatim)
3. Ask the 3 core questions. Record answers verbatim.
4. After each conversation, note: (a) user type (A or B), (b) enthusiasm level (1–5), (c) would they deposit? (d) how much? (e) what's the single biggest concern?

**Draft material**:

> **Outreach pitch (adapt to channel — DM, call, coffee chat):**
>
> "We're exploring a savings product that works like Premium Bonds but on-chain. You deposit stablecoins [or: you deposit money], it goes into a yield-generating vault, and instead of earning interest directly, the yield funds a monthly prize draw. Your deposit is always safe — you can withdraw at any time. Think of it as: save money, get entered into a monthly draw for prizes ranging from $50 to $15,000, risk nothing."
>
> **3 core questions:**\
> 1. "If this existed today and you trusted it, would you deposit? How much?"\
> 2. "What's the single thing that would stop you from using this?"\
> 3. "Would you rather earn a guaranteed 4% APY on your savings, or enter a monthly draw where you might win $15,000 but might win nothing? Why?"
>
> **Follow-up if strong interest:**\
> - "Would you be willing to be an early tester when we have a prototype?"\
> - "Do you know anyone else who'd be interested in this?"

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Conversations completed: ___ / 10
- User A conversations: ___
- User B conversations: ___
- Strong interest (would deposit): ___
- Average deposit amount cited: ___
- Top concerns raised: ___
- Key quotes / evidence: ___
- Surprises: ___

---

### Task 2: Community post / social teaser

| | |
|---|---|
| **Priority** | 2 — broader reach than outreach, tests whether the framing resonates with audiences we can't reach 1:1 |
| **Owner** | |
| **Deadline** | 2026-02-25 |
| **Purpose** | Test whether the "DeFi Premium Bonds" framing generates conversation and inbound interest from the DeFi community (User A) and/or crypto-curious audiences (User B). |
| **Definition of done** | Posts published in at least 2 channels. Meaningful engagement recorded — defined as: 10+ substantive replies (not just upvotes), or 3+ inbound DMs asking "when does this launch?" |

**Instructions**:

1. Post in **DeFi-native channels** (for User A signal):
   - r/defi, r/ethfinance, r/CryptoCurrency
   - Crypto Twitter / X — thread format works best
   - Relevant DeFi Discord servers (e.g. Aave, Morpho, yield-focused communities)
2. Post in **crypto-curious / personal finance channels** (for User B signal):
   - r/UKPersonalFinance (Premium Bonds angle), r/personalfinance
   - UK-focused fintech communities
3. Use different framing for each audience (see drafts below)
4. Do NOT shill or hard-sell — frame as "exploring this idea, would you use it?"
5. Track: replies, DMs, upvotes, shares, tone of responses, and any "this already exists" or "PoolTogether does this" responses (important signal)

**Draft material**:

> **DeFi-native post (r/defi, CT — User A framing):**
>
> Title: "No-loss prize savings on Aave/Morpho yield — would you use this?"
>
> "Exploring an idea: a protocol where you deposit stablecoins into Aave/Morpho vaults, but instead of earning yield directly, the yield funds a monthly prize draw. Your principal is always withdrawable. Basically PoolTogether's mechanic but with a proper UX layer and better yield sources.
>
> Monthly prize pool at $10M TVL would be ~$40k — enough for a $15k grand prize + hundreds of smaller wins.
>
> Genuine question: would you deposit into something like this? What's the minimum prize pool that would make it worth your while vs. just earning yield directly? And if you've used PoolTogether — what worked, what didn't?"

> **Crypto-curious / personal finance post (r/UKPersonalFinance — User B framing):**
>
> Title: "Would you use 'digital Premium Bonds' if they existed?"
>
> "Premium Bonds are the UK's most popular savings product — £122bn+ deposited. The mechanic is simple: your money is safe, and instead of interest, you're entered into monthly prize draws.
>
> There's a growing space in crypto/DeFi where the same mechanic could work — deposit stablecoins (digital dollars/pounds), the yield funds prize draws, your deposit is always safe and withdrawable.
>
> Curious: if something like this existed with a clean, simple interface — no need to understand the crypto plumbing — would you consider it? What would you need to trust it?"

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Channels posted: ___
- Total substantive replies: ___
- Inbound DMs / "when launch?": ___
- Sentiment summary: ___
- "This already exists" responses: ___
- User A vs User B engagement comparison: ___
- Key quotes / evidence: ___
- Surprises: ___

---

### Task 3: Landing page + waitlist

| | |
|---|---|
| **Priority** | 3 — lower signal-per-hour than conversations but captures commitment (email = intent) and gives a number the Shark Tank panel can evaluate |
| **Owner** | |
| **Deadline** | 2026-02-28 |
| **Purpose** | Test whether the value proposition is compelling enough for people to act (leave their email). Measure signup rate and ICP quality. |
| **Definition of done** | Landing page live. 20+ signups from target ICP (not friends/colleagues). At least basic data on who's signing up (crypto experience level). |

**Instructions**:

1. Build a simple single-page site (Carrd, Framer, or similar — do not over-invest in this)
2. Headline + 3 bullet value prop + email capture + 1-question survey
3. The survey question should segment User A vs User B: "Do you currently hold any cryptocurrency?" (Yes, actively use DeFi / Yes, but just holding on an exchange / No, but I'm interested / No)
4. Drive traffic from community posts (Task 2) + any paid channels worth testing (small budget — $50–100 on targeted Reddit/Twitter ads if available)
5. Track: total signups, signup rate (visits → signups), survey responses, traffic source

**Draft material**:

> **Landing page copy:**
>
> **Headline**: "Win prizes on your savings. Risk nothing."
>
> **Subhead**: "Deposit stablecoins. Your money earns yield in DeFi vaults. That yield funds monthly prize draws — from $50 to $15,000. Your deposit is always safe and always withdrawable."
>
> **3 bullets**:\
> - No loss of principal — withdraw your full deposit at any time\
> - Monthly prize draws — the more you save, the more entries you get\
> - Transparent and verifiable — every draw is provably fair on-chain
>
> **CTA**: "Join the waitlist — be first to deposit when we launch."
>
> **Survey question**: "Do you currently hold any cryptocurrency?"\
> - Yes, I actively use DeFi protocols\
> - Yes, I hold crypto on an exchange (Coinbase, Binance, etc.)\
> - No, but I'm interested in crypto\
> - No, and I'm not particularly interested

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Total signups: ___
- Signup rate (visits → signups): ___
- Survey breakdown: ___
- Traffic sources: ___
- Key quotes / evidence (if any freeform feedback): ___
- Surprises: ___

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates that this action pack should help resolve. Pulled from `debate-log.md`.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 5 | Primary user type decision — User A (crypto-native) or User B (crypto-curious fiat saver) | Step 2 PM + UX | | Open | Informed by Tasks 1–3: which user type shows stronger signal? |

Conditions 1–4 and 6 are tracked in the parallel action pack: `actions/resolve-step2-conditions.md`.

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] At least one of the Step 2.5 gate criteria is met:
  - 20+ genuine signups from target ICP (not friends/colleagues)
  - Meaningful engagement with relevant audience on teaser content
  - 3+ design partner conversations with explicit strong interest
  - 1+ pre-sale, LOI, or clear verbal commitment to pay
- [ ] User A vs User B signal is recorded — which segment showed stronger demand?
- [ ] All tasks have results recorded (even if the result is "no signal")
- [ ] All conditions in the tracker above are either resolved or escalated with a stated reason

**If gate criteria are not met**: Do not force it. Record what you found and escalate to the bot — weak signal is itself a signal and should be discussed before proceeding.

---

## Mid-Point Check-in

At the mid-point date above (2026-02-22), check in with the bot — even if tasks are incomplete. Report:

- Which tasks are done, in progress, or not started
- Any early signal (positive or negative) from completed tasks
- Any blockers or surprises

The bot will assess whether:
- Signal is already strong enough to proceed early (no need to finish remaining tasks)
- The approach needs adjusting (e.g. pivot from landing page to outreach)
- The pack is on track and should continue as planned

**Don't wait until the deadline to surface problems.** If Task 1 gives a clear "no" signal after two days, the team should know immediately — not after two weeks of landing page work.

---

## Handback

When this action pack is complete (or the deadline is reached), bring the results back to the bot (paste them or point to this file). The bot will:

1. Log the results in `debate-log.md`
2. Assess whether the gate criteria are met
3. Either advance the pipeline or flag what's missing
4. If the time-box expired without meeting gate criteria, the bot will assess whether the lack of signal is itself a finding — and whether to adjust, extend (with explicit justification), or escalate

---

_Generated by PM Bot from `templates/action-pack.md`_
