---
title: "Action Pack: Resolve Step 2 Conditions"
---

# Action Pack: Resolve Step 2 Conditions

> **Project**: defi-prize-savings\
> **Pipeline step**: Step 2 → Step 3 blockers (run in parallel with Step 2.5 demand validation)\
> **Generated**: 2026-02-15\
> **Deadline**: 2026-03-01\
> **Time-box**: 2 weeks — these are research and outreach tasks, not builds. If a condition can't be resolved in 2 weeks, it's either blocked on an external dependency (name it) or the team hasn't started (escalate).\
> **Mid-point check-in**: 2026-02-22\
> **Status**: Not started

---

## Objective

Resolve the 5 outstanding conditions from the Step 2 gate that are blocking entry to Step 3. These are independent of demand validation (Step 2.5) and should be worked in parallel. The project cannot begin user stories until all conditions are either resolved or explicitly escalated with a stated reason.

---

## Context for the Team

We're building a DeFi prize-linked savings product — users deposit stablecoins into yield-generating vaults, forgo direct interest, and enter monthly prize draws funded by pooled yield. Think "on-chain Premium Bonds." The Step 2 debate validated the problem but surfaced regulatory, technical, and product design questions that must be answered before we invest in full spec work. These aren't nice-to-haves — the Devil's Advocate flagged conditions 1–4 as hard blockers, and condition 5 (insurance/hedge) was raised by the full debate panel.

---

## Tasks

> Tasks are listed in priority order — **start with Task 1**. If the team only has bandwidth for one task, do Task 1. The bot orders tasks by signal-per-hour: direct conversations and outreach almost always give better signal faster than landing pages or content. If early tasks give a clear answer, the remaining tasks may become unnecessary.

### Task 1: Confirm jurisdiction and regulatory structure

| | |
|---|---|
| **Priority** | 1 — this is the single highest-risk unknown; everything else is moot if the product can't legally operate |
| **Owner** | |
| **Deadline** | 2026-02-28 |
| **Purpose** | Confirm that the proposed legal wrapper (gambling/casino license) is the correct structure for a prize-linked savings product — not just a lottery product — in the target jurisdiction. |
| **Definition of done** | Written confirmation from the compliance resource naming: (a) the target jurisdiction, (b) the regulatory classification of this product, (c) the specific license or exemption required, (d) whether the no-loss framing affects classification. |

**Instructions**:

1. Schedule a call or async brief with the compliance resource
2. Share the problem statement (`02-problem-statement.md`) and the DA's regulatory concerns (Section "Devil's Advocate" in the Step 2 debate)
3. Ask specifically:
   - Is a gambling/casino license the right structure, or does a prize-linked savings account require financial services registration?
   - Does the no-loss framing (principal always returned) exempt this from lottery classification in the target jurisdiction?
   - What is the PoolTogether SEC subpoena precedent's relevance to our structure?
   - What KYC/AML obligations apply?
4. Document the response verbatim — not paraphrased

**Draft material**:

> **Briefing email/message for compliance resource:**
>
> We're evaluating a DeFi product that works like UK Premium Bonds on-chain. Users deposit stablecoins into yield-generating vaults (Aave/Morpho). The yield is pooled and distributed as monthly prize draws. Users can withdraw their principal at any time — no loss of deposit.
>
> Key questions:\
> 1. In [target jurisdiction], how is this product classified — savings product, lottery, gambling, or financial instrument?\
> 2. Is a gambling/casino license the correct wrapper, or do we need financial services registration?\
> 3. Does the no-loss mechanic (principal always returned) affect the classification?\
> 4. PoolTogether (functionally identical on-chain product) received a SEC subpoena in 2022 arguing yield-bearing positions were unregistered securities. How does this precedent affect us?\
> 5. What KYC/AML requirements apply at launch?
>
> We need a written answer before we can proceed to full spec work. Timeline: 2 weeks.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Jurisdiction confirmed: ___
- Regulatory classification: ___
- License/exemption required: ___
- KYC/AML obligations: ___
- Surprises: ___

---

### Task 2: Define PoolTogether differentiation narrative

| | |
|---|---|
| **Priority** | 2 — strategic, not blocking on external parties; can be done in a few hours of focused work |
| **Owner** | |
| **Deadline** | 2026-02-25 |
| **Purpose** | Articulate why this product succeeds where PoolTogether has not, with a structural argument — not just "better UX." |
| **Definition of done** | A 1-page written narrative covering: (a) why PoolTogether plateaued at ~$40M TVL, (b) what structural advantage this product has, (c) what specific distribution/onboarding difference drives different outcomes. |

**Instructions**:

1. Research PoolTogether's history: launch (2019), peak TVL (~$40M), current state, marketing approaches, user demographics, v4/v5 changes
2. Investigate why US-based PLSA products (SaveUp, PrizePool) failed to scale — was it CAC, prize pool size, UX, or regulatory friction?
3. Write the differentiation narrative answering the DA's question: "What specific advantage does this product have over PoolTogether that will drive meaningfully different adoption outcomes?"
4. The CPO's hypothesis is that differentiation is at the distribution and onboarding layer (not the mechanic). Test this: has PoolTogether actually tried mainstream distribution? What evidence exists either way?

**Draft material**:

> **Research prompts to get started:**\
> - PoolTogether governance forum and Discord — search for retrospectives, post-mortems, user feedback\
> - Dune Analytics — PoolTogether TVL history, depositor demographics, average deposit size\
> - SaveUp and PrizePool — Y Combinator profiles, Crunchbase, any post-mortem content\
> - Key question: Did PoolTogether fail at distribution, or does the on-chain prize savings mechanic have a ceiling?

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Why PoolTogether plateaued: ___
- Structural differentiation argument: ___
- Key quotes / evidence: ___
- Surprises: ___

---

### Task 3: Define yield floor policy

| | |
|---|---|
| **Priority** | 3 — important but can be resolved with internal discussion + modelling, no external dependency |
| **Owner** | |
| **Deadline** | 2026-02-25 |
| **Purpose** | Define the minimum APY below which prize draws are suspended or the product adapts, and communicate this clearly in the product mechanics. |
| **Definition of done** | Written policy stating: (a) the minimum APY threshold, (b) what happens when yield drops below it (suspend draws? reduce frequency? supplement from treasury?), (c) how this is communicated to users. |

**Instructions**:

1. Review the prize pool modelling in `01-idea-brief.md` (Prize Pool Modelling section)
2. Look at historical Aave/Morpho USDC yields — specifically the 2023 period where yields dropped below 1%
3. Model the prize pool at 1%, 2%, and 3% APY across the TVL scenarios already in the brief
4. Decide: at what APY does the prize pool become too small to be compelling? (DA's benchmark: at 1% APY on $10M TVL, monthly prize pool is ~$8,300 — barely enough for a grand prize)
5. Define the policy: what does the product do when yield drops below the threshold?
6. Define user communication: is this in the T&Cs? Is there an in-product indicator?

**Draft material**:

> **Quick yield floor model (fill in):**
>
> | APY | TVL $5M | TVL $10M | TVL $25M | Viable? |\
> |---|---|---|---|---|\
> | 1% | $3,958/yr → $330/mo | $7,917/yr → $660/mo | $19,792/yr → $1,649/mo | |\
> | 2% | $7,917/yr → $660/mo | $15,833/yr → $1,319/mo | $39,583/yr → $3,299/mo | |\
> | 3% | $11,875/yr → $990/mo | $23,750/yr → $1,979/mo | $59,375/yr → $4,948/mo | |
>
> **Policy options:**\
> - A) Suspend draws below [X]% APY — transparent but risks user exodus\
> - B) Reduce draw frequency (monthly → quarterly) — preserves prize size but reduces engagement\
> - C) Supplement from protocol treasury — maintains UX but costs money\
> - D) Hybrid: reduce frequency first, suspend if still below threshold

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Minimum APY threshold: ___
- Policy when below threshold: ___
- User communication approach: ___
- Surprises: ___

---

### Task 4: Scope smart contract audit timeline

| | |
|---|---|
| **Priority** | 4 — needs external outreach but is a scheduling/procurement task, not a research task |
| **Owner** | |
| **Deadline** | 2026-03-01 |
| **Purpose** | Confirm that a smart contract audit can be scoped and completed within the 3-month build window, and understand the cost. |
| **Definition of done** | At least 2 audit firm quotes or availability confirmations, with: (a) estimated scope, (b) timeline, (c) cost range, (d) availability within the next 3 months. |

**Instructions**:

1. Identify 3–4 reputable DeFi audit firms (e.g. Trail of Bits, OpenZeppelin, Consensys Diligence, Cyfrin, Code4rena)
2. Send a brief scope description (see draft below) and ask for: availability, estimated timeline, and ballpark cost
3. The DA flagged audits take 4–8 weeks and cost $30–100k — validate this against actual quotes
4. Critical constraint: the audit must complete before user funds are accepted. It's a launch blocker, not a post-launch task.

**Draft material**:

> **Audit scope brief for firms:**
>
> We're building a prize-linked savings protocol on EVM (chain TBD). Core contracts:\
> - Vault contract: accepts stablecoin deposits, tracks user balances and prize eligibility (units at $100 each)\
> - Yield integration: deposits routed to Aave/Morpho vaults, yield accrued and collected\
> - Prize pool contract: collects yield, runs monthly draw using Chainlink VRF or Pyth Entropy, distributes tiered prizes\
> - Withdrawal contract: allows users to withdraw principal at any time
>
> Estimated contract complexity: Medium. No novel cryptographic primitives — standard ERC-4626 vault pattern + VRF integration + prize distribution logic.
>
> Questions: (1) Estimated timeline for audit? (2) Availability in the next 3 months? (3) Ballpark cost? (4) Do you need a code review before formal engagement?

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Firms contacted: ___
- Best timeline: ___
- Cost range: ___
- Availability confirmed: ___
- Surprises: ___

---

### Task 5: Specify insurance/hedge mechanism for principal safety

| | |
|---|---|
| **Priority** | 5 — requires some research but also depends partially on Task 1 (regulatory structure may constrain options) |
| **Owner** | |
| **Deadline** | 2026-03-01 |
| **Purpose** | Define how the "no-loss" promise is backed — what mechanism protects user principal against stablecoin depeg and Aave/Morpho bad debt? |
| **Definition of done** | Written specification naming: (a) the risk vectors covered, (b) the mechanism (DeFi insurance protocol, reserve fund, overcollateralisation, explicit disclaimer, or combination), (c) the counterparty, (d) the cost, (e) what "no-loss" actually means in terms the user sees. |

**Instructions**:

1. Identify the specific risk vectors: (a) stablecoin depeg (USDC lost peg briefly in March 2023), (b) Aave/Morpho smart contract exploit or bad debt, (c) our own smart contract vulnerability (covered by audit — Task 4)
2. Research DeFi insurance options: Nexus Mutual, InsurAce, Unslashed — what do they cover, at what cost, with what payout terms?
3. Consider alternatives: protocol-owned reserve fund (% of yield set aside), overcollateralisation, or explicit disclaimer ("principal return is expected but not guaranteed — smart contract and depeg risks apply")
4. The DA's question: "Who is the counterparty, what does it cost, and does it actually cover the risk vectors?" — answer all three.
5. Note: this interacts with the yield floor policy (Task 3) — if we're setting aside yield for an insurance reserve, that reduces the prize pool.

**Draft material**:

> **Options matrix (fill in after research):**
>
> | Mechanism | Risk vectors covered | Cost (% of TVL or yield) | Counterparty risk | Realistic? |\
> |---|---|---|---|---|\
> | Nexus Mutual | Smart contract exploit | ~2.6% of cover/year | Nexus pool solvency | |\
> | InsurAce | Depeg + smart contract | TBD | | |\
> | Protocol reserve fund | All (self-insured) | X% of yield diverted | None (but finite) | |\
> | Explicit disclaimer | None (risk passed to user) | $0 | N/A | |\
> | Hybrid: insurance + reserve + disclaimer | Layered | TBD | | |

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Mechanism chosen: ___
- Risk vectors covered: ___
- Cost: ___
- What "no-loss" means to the user: ___
- Surprises: ___

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates that this action pack should help resolve. Pulled from `debate-log.md`.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 1 | Jurisdiction confirmed + regulatory structure validated by compliance resource | Step 2 DA | | Open | Task 1 |
| 2 | PoolTogether differentiation narrative explicitly stated | Step 2 DA + CPO | | Open | Task 2 |
| 3 | Yield floor policy defined (minimum APY before draws suspend) | Step 2 DA | | Open | Task 3 |
| 4 | Smart contract audit scoped and timeline confirmed | Step 2 DA | | Open | Task 4 |
| 5 | Primary user type decision — User A or User B | Step 2 PM + UX | | Open | Informed by demand validation action pack — not resolved here |
| 6 | Insurance/hedge mechanism for principal safety specified | Step 2 debate | | Open | Task 5 |

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] Jurisdiction and regulatory classification confirmed in writing (Task 1)
- [ ] PoolTogether differentiation narrative written and defensible (Task 2)
- [ ] Yield floor policy defined with specific threshold and response mechanism (Task 3)
- [ ] At least 2 audit firm quotes received with timeline and availability (Task 4)
- [ ] Insurance/hedge mechanism specified with named counterparty and cost (Task 5)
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
