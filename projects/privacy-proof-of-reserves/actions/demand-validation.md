---
title: "Action Pack: Demand Validation — Privacy Proof of Reserves"
---

# Action Pack: Demand Validation

> **Project**: `privacy-proof-of-reserves`\
> **Pipeline step**: Step 2.5 — Demand Validation\
> **Generated**: 2026-02-27\
> **Deadline**: 2026-03-13 (2 weeks)\
> **Time-box**: 2 weeks — if the team can't generate signal in this window, that's a data point, not a reason to extend. Every week in validation is a week off the 3-month build clock.\
> **Mid-point check-in**: 2026-03-06\
> **Status**: Not started

---

## Objective

Confirm or deny this specific proposition: **on-chain vault managers with $1M+ TVL will pay $2k–$5k/year for ZK proof-of-reserves as a real-time trust signal, AND institutional counterparties find the ZK proof attestation meaningful in their vault evaluation process.**

Both sides must return positive signal. Vault manager WTP without counterparty acceptance = product with no buyer's network effect. Counterparty demand without vault manager WTP = demand with no paying customer.

Passing this gate unlocks Step 2.7 (Shark Tank panel) and starts the 3-month build clock. Weak signal here is the correct time to stop — not after 3 months of build.

---

## Context for the Team

We're building a ZK (zero-knowledge) proof-of-reserves platform for on-chain DeFi vault managers. Vault managers (yield aggregators, protocol vaults, tokenised asset funds) have no credible way to demonstrate solvency to depositors and institutional counterparties without either exposing sensitive position data or paying $15k–$100k for a slow traditional audit. Our product lets a vault manager generate a cryptographically verifiable proof that their on-chain holdings meet or exceed a self-declared threshold — in under 5 minutes, without revealing what they hold.

The v1 product targets on-chain EVM vault managers with $1M+ TVL. The company's own DEX is the first customer and reference case. We need to confirm that external vault managers experience this problem acutely enough to pay for a solution, and that their counterparties (depositors, institutional allocators) will treat a ZK proof as a meaningful trust signal.

**Key persona context from the debate:**
- The problem is not "do vault managers know they have a trust problem" (they do) — it's "do they experience it acutely enough to pay to solve it"
- The counterparty research is equally critical: the UX persona flagged that we have zero data on how counterparties currently evaluate vault trustworthiness. The verification badge is the product — we need to know if it would change a decision.
- Conditions from the debate carrying forward into this validation:
  - **C4 (UX)**: 2–3 conversations with institutional counterparties or high-value depositors who have evaluated a vault in the past 12 months

---

## Tasks

> Tasks are listed in priority order. **Start with Task 1.** Direct conversations with vault managers give 10x better signal than a landing page. If Tasks 1 and 2 return strong positive signal from 4+ conversations, Task 3 (landing page) may be unnecessary — assess at mid-point.

---

### Task 1: Vault Manager Direct Outreach (Design Partner Conversations)

| | |
|---|---|
| **Priority** | 1 — highest signal per hour |
| **Owner** | _assign_ |
| **Deadline** | 2026-03-10 (first 10 days) |
| **Purpose** | Confirm that vault managers experience the trust/verification problem acutely enough to pay for a solution. Get "I would pay X for this" or "this isn't a real problem for me and here's why" — both are useful. |
| **Definition of done** | Minimum 5 conversations completed with on-chain vault managers managing $1M+ TVL. At least 3 responses to the WTP question (even a "no"). Results recorded verbatim (don't paraphrase — paste the exact quote). |

**Instructions:**

1. **Identify 15–20 target vault managers to approach.** Sources:
   - DeFi Llama's "Yield" and "Vaults" categories — filter for $1M–$100M TVL protocols. Target the protocol founder / technical lead, not generic community addresses.
   - Yearn Finance community (Discord, Telegram) — moderately-sized vault operators frequently post there
   - Convex Finance, Beefy Finance, Harvest Finance, Idle Finance, StakeDAO community — these are the archetype target customers
   - Twitter/X search: `vault manager DeFi TVL audit` — vault operators who have publicly discussed trust/verification topics
   - Company's existing DeFi ecosystem relationships — the DEX team has protocol connections; leverage them

2. **Reach out via Twitter DM or Discord.** Use the outreach script below. Do not use email cold outreach — vault managers live in Discord/Twitter. Subject line / first message is everything.

3. **Schedule a 20-minute call.** Frame it as product discovery, not a sales call. You want to understand their problem, not pitch them.

4. **Run the conversation using the interview guide below.**

5. **Record results immediately after each call** in the Results section at the bottom of this task.

**Draft outreach message (Twitter DM / Discord):**

> Hey [name] — I'm doing research on how vault managers handle reserve verification and investor trust. I know the traditional audit route is slow and expensive, and I'm curious whether this is actually a painful problem for you or something you've found a good workaround for. Would you be up for a 20-minute call? No pitch — genuinely trying to understand if this is worth solving. Happy to share what we're building at the end if it's relevant.

*Variations for context:*
- If they've had a public trust incident: "I saw [incident/post] and was curious how that affected your depositor relationships..."
- If they've mentioned audits: "I noticed you mentioned an audit recently — curious how that process went for you and whether it solved what you needed..."

**Interview guide (20-minute structure):**

*Opening (2 min)*
- "Tell me about your vault — how long running, rough TVL range, what kind of depositors you serve?"

*Problem discovery (10 min)*
- "How do depositors and prospective investors currently evaluate whether to trust your vault?"
- "Have you ever lost TVL — or failed to attract capital — that you think was attributable to trust or verification concerns?"
- "What do you currently do to demonstrate that your reserves are solid? How well does that work?"
- "Have you ever engaged a third-party auditor for reserve verification? What was that experience like?"
- "If you imagine a prospective institutional allocator looking at your vault — what's the first thing they ask for that you can't easily give them?"

*Solution probe (5 min)*
- "If there were a tool that let you generate a cryptographic proof that your on-chain holdings meet a threshold you declare — verifiable by anyone, without revealing your positions — would that be useful? Why or why not?"
- "Who would you primarily want to share that proof with?"
- "If this cost $3,000 a year per vault, would that be in the range of what you'd pay? Too much? What would make you say yes?"

*Closing (3 min)*
- "Is there anyone else in your network running vaults who you think has a strong opinion on this problem?"
- "Can I follow up with you as we develop this further?"

**Results** (filled in by team):

| # | Protocol | TVL approx. | Problem confirmed? | WTP signal | Key quote | Date |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |

- Raw count (conversations): ___
- WTP confirmed (explicit "I would pay"): ___
- WTP denied (explicit "not worth paying for"): ___
- Surprises / unexpected findings: ___

---

### Task 2: Counterparty Research (Institutional Allocator / Depositor Interviews)

| | |
|---|---|
| **Priority** | 2 — critical for UX Condition C4 |
| **Owner** | _assign_ |
| **Deadline** | 2026-03-10 |
| **Purpose** | Understand how counterparties currently evaluate vault trustworthiness, and whether a ZK proof badge would change their behaviour. This is the "other side of the market" — without it, we're building a verification UX nobody asked for. |
| **Definition of done** | Minimum 3 conversations with institutional DeFi capital allocators, DAO treasury managers, or sophisticated individual depositors who have evaluated a vault's trustworthiness in the past 12 months. Results recorded verbatim. |

**Instructions:**

1. **Identify 8–12 target counterparties.** Sources:
   - DAO treasury managers (Uniswap, Aave, Compound governance forums — treasury committee members who allocate to yield strategies)
   - DeFi-native family offices and fund operators (Galaxy, Wintermute, Amber Group — DeFi desks often post publicly)
   - Active DeFi Discord communities where sophisticated depositors discuss vault evaluation (Yearn Discord, Curve Discord, governance forums)
   - Company's DEX — the team already interacts with institutional-grade depositors; leverage existing relationships

2. **Same outreach approach as Task 1** — Twitter DM or Discord, 20-minute discovery call. Do not pitch. Listen.

**Draft outreach message:**

> Hey [name] — I'm doing research on how DeFi capital allocators evaluate vault trustworthiness before depositing. I'm curious what signals you actually use, and whether there are things you'd want to see that don't currently exist. 20-minute call? No pitch.

**Interview guide:**

*Opening (2 min)*
- "What kind of capital do you allocate — rough scale and to what types of vaults?"

*Problem discovery (10 min)*
- "Walk me through how you evaluate a vault before depositing a significant amount. What do you look at?"
- "What information is hardest to find or verify?"
- "Have you ever declined to deposit in a vault that looked good on the surface because you couldn't verify something? What was missing?"
- "Have you ever pulled capital from a vault after a market stress event, even though you had no specific evidence of a problem? What was driving that?"

*Solution probe (5 min)*
- "If a vault operator could show you a cryptographic proof that their on-chain holdings meet a minimum threshold they've declared — verifiable on-chain, without revealing their exact positions — would that change how you evaluate them?"
- "Would you trust that kind of attestation, or would you still want a traditional audit alongside it?"
- "What would a trust badge need to show you to actually move your deposit decision?"

*Closing (3 min)*
- "What's the most important piece of information about a vault that currently doesn't exist and you wish did?"

**Results** (filled in by team):

| # | Counterparty type | Capital scale | ZK proof = meaningful? | Still need traditional audit? | Key quote | Date |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |

- Conversations completed: ___
- ZK proof accepted as meaningful standalone signal: ___
- ZK proof only useful alongside traditional audit: ___
- Surprises / unexpected findings: ___

---

### Task 3: Landing Page + Waitlist

| | |
|---|---|
| **Priority** | 3 — lower signal-per-hour than direct conversations, but builds a warm pipeline and tests value prop resonance at scale |
| **Owner** | _assign_ |
| **Deadline** | 2026-03-06 (build by mid-point; run for second week) |
| **Purpose** | Test whether the value proposition resonates with DeFi vault managers at the top of the funnel. Also builds the waitlist that converts to early customers at launch. |
| **Definition of done** | Landing page live with email capture. 20+ signups from identifiable vault managers (not generic crypto enthusiasts). Quality matters more than quantity — a signup from the founder of a $5M TVL vault is worth 50 anonymous signups. |

**Instructions:**

1. **Build a minimal landing page.** Use a no-code tool (Webflow, Framer, Carrd) — do not spend engineering time on this. Aim for 2–4 hours total build time.

2. **Core content (below is draft copy — adapt as needed):**

---

**HEADLINE**: Prove your vault is legit. Without opening your books.

**SUBHEADLINE**: ZK Proof of Reserves for DeFi vault managers. Generate a cryptographically verifiable proof that your on-chain holdings meet your declared threshold — in under 5 minutes. Privacy-preserving. Trustless. Verifiable by anyone.

**PROBLEM (one column):**
> Your depositors want proof. Your institutional leads want audits. Traditional audits cost $50k and take 3 months. On-chain transparency reveals positions you can't afford to expose.
>
> There's no good option — until now.

**HOW IT WORKS (three steps):**
1. Connect your vault — supports ERC-4626 compatible vaults on Ethereum and major L2s
2. Declare your reserve threshold — the minimum you commit to holding
3. Generate a ZK proof — cryptographically verifiable, instantly shareable, privacy-preserving

**WHO IT'S FOR:**
> Yield aggregators. Protocol-managed vaults. Tokenised asset managers. Anyone managing on-chain capital who needs to demonstrate trustworthiness without exposing strategy.

**CTA:**
> Join the early access list → [email capture]
>
> First 20 vaults onboarded free for the first year. [Optional — use only if leadership approves a launch incentive]

---

3. **Distribute the landing page URL in:**
   - DeFi-specific Discord servers: Yearn Discord (#governance, #dev), Beefy Finance Discord, Llama Discord (treasury managers), ETHDenver / DeFi Dev channels
   - Twitter/X: post as the company account or as a founder, explicitly addressing vault managers. Use hashtags: #DeFi #ProofOfReserves #ZKProof #VaultManager
   - DeFiLlama community forums / Reddit r/defi if relevant
   - Company's own ecosystem contacts — the DEX team's existing DeFi relationships

4. **For each signup**: capture email + optionally "what vault are you running / what's your TVL range?" — a one-field optional question on the form. This lets you qualify ICP before outreach.

5. **Log all signups in the Results section below.**

**Results** (filled in by team):

- Landing page live: [ ] Yes / [ ] No — URL: ___
- Total signups: ___
- ICP-qualified signups (identifiable vault managers, $1M+ TVL signal): ___
- Notable signups: ___
- Conversion rate (visits → signup): ___%
- Surprises in the signup data: ___

---

### Task 4: Internal First Customer Confirmation

| | |
|---|---|
| **Priority** | 4 — quick win, no external work needed |
| **Owner** | _assign (company DEX team lead)_ |
| **Deadline** | 2026-03-01 (this week) |
| **Purpose** | Confirm that the company's own DEX vault team would pay for and use this product. This is the first customer and the reference case. Get explicit sign-off — "yes we'd use this and pay for it" or "actually we wouldn't and here's why." Both are useful. |
| **Definition of done** | DEX product/tech lead confirms: (a) the problem statement matches their lived experience; (b) they would pay $2k–$5k/year for this; (c) they'd be willing to be the first public reference customer. |

**Instructions:**

1. Set up a 30-minute internal call with the DEX vault lead and/or DEX product lead.
2. Walk through the problem statement from `02-problem-statement.md` and ask: "Does this match your experience? Is this a real problem for you?"
3. Present the product concept (ZK proof of reserve threshold, published attestation).
4. Ask directly: "Would you pay $3k/year for this? Would you be the reference customer we use with external vault managers?"

**Results** (filled in by team):

- Call completed: [ ] Yes / [ ] No
- Problem confirmed? [ ] Yes / [ ] No — notes: ___
- WTP confirmed? [ ] Yes / [ ] No — price sensitivity: ___
- Reference customer willing? [ ] Yes / [ ] No
- Key feedback: ___

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates carried into this action pack.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| C1 | Legal structuring confirmed: platform = cryptographic tooling; vault manager = sole declarant. ToS language required before Step 3. | DA — Step 2 | _assign_ | Open | _to be resolved_ |
| C2 | ZK circuit audit path named: Noir/Provisions foundation confirmed; audit firm (Zellic / Trail of Bits / Veridise) identified and briefed. Brief can start now, before development begins. | Tech Lead — Step 2 | _assign_ | Open | _to be resolved_ |
| C3 | Proof limitation disclosures specified as first-class product requirements in PM spec: proof is point-in-time only; does not attest to withdrawal liquidity or ongoing solvency. To be captured in user stories at Step 3. | PM — Step 2 | _assign_ | Open (Step 3) | _carries to user stories_ |
| C4 | 2–3 verifier-side research conversations (institutional counterparty / high-value depositor) included in demand validation scope. | UX — Step 2 | _assign_ | **In progress — Task 2 above** | _resolved when Task 2 complete_ |

**Note on C1 and C2**: These are not demand validation tasks — they're legal and technical tasks that should run in parallel with demand validation, not after it. Assign owners this week and confirm progress at mid-point check-in. Neither blocks demand validation, but both block Step 3 (user stories).

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] At least 5 vault manager conversations completed (Task 1)
- [ ] At least 3 counterparty conversations completed (Task 2, C4 resolved)
- [ ] At least one of: 20+ ICP-qualified landing page signups (Task 3), OR 3+ conversations with explicit "I would pay" signal
- [ ] Internal DEX first customer confirmation obtained (Task 4)
- [ ] Results recorded verbatim — do not paraphrase; paste quotes
- [ ] At least one of these demand signal thresholds met:
  - [ ] 3+ design partner conversations with explicit strong interest and WTP signal, OR
  - [ ] 1+ verbal commitment to pay (design partner or pre-sale), OR
  - [ ] 20+ genuine ICP-qualified signups

**If gate criteria are not met**: Record what you found and escalate before the deadline. Weak demand signal (e.g. "nice idea but not worth paying for") is a finding — bring it back to the bot for assessment before deciding whether to continue to Step 2.7.

---

## Mid-Point Check-in

On **2026-03-06**, check in with the bot with:
- Tasks completed, in progress, or not started
- Any early signal — positive ("3 vault managers said they'd pay today") or negative ("everyone said they use traditional audits and are fine with it")
- Any blockers (can't get meetings, wrong channels, etc.)

The bot will assess whether to continue as planned, adjust approach, or escalate.

---

## Handback

When complete (or deadline reached), bring results back by sharing this file or pasting the Results sections. The bot will:
1. Log all findings in `debate-log.md`
2. Assess whether gate criteria are met
3. Update the Demand Confidence scorecard dimension (currently 2 — expected to update based on signal)
4. Either generate the Shark Tank memo (Step 2.7) or flag what's missing

---

_Generated by PM Bot from `templates/action-pack.md`_\
_2026-02-27 — demand validation action pack for `privacy-proof-of-reserves`_
