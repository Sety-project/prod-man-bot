---
title: Problem Statement
---

# Problem Statement

> **Pipeline**: Step 2 of 9\
> **Purpose**: Define the problem precisely and validate it's worth solving.\
> **Debate required**: DA (first), CPO, PM, UX

---

## The Problem

**Problem statement** (one sentence, precise):
> Crypto-curious retail savers earn near-zero real returns on fiat savings with no psychological reward, while DeFi yield products offer better rates but are too complex, risky-feeling, and opaque for mainstream adoption — leaving a proven and high-demand savings mechanic (prize-linked savings, as demonstrated by UK Premium Bonds) completely unaddressed on-chain.

**Affected user**:
Crypto-curious retail saver — an individual who has some savings (typically $1k–$20k) sitting in a bank savings account or stablecoin, is aware of DeFi and crypto, but has not found a compelling enough reason to deploy those funds on-chain. Possibly already holds some stablecoins or ETH via Coinbase/Binance but hasn't engaged with DeFi protocols directly. Motivated by better returns but deterred by complexity and perceived risk. Maps to **Segment 1** (Retail DeFi / Democratised Finance Users) in `company/target-market.md`.

**Frequency**: Continuous — their savings are always deployed somewhere, and the opportunity cost is always present.

**Severity**: Opportunity cost (missed yield in excess of bank rate), plus psychological flatness of current savings — no engagement, no upside events, no reason to maintain the behaviour. The Premium Bonds evidence shows that converting interest into prize draws increases deposits dramatically — the severity is not just financial but behavioural.

---

## Evidence

| Evidence point | Confidence | Source |
|---|---|---|
| Retail savers are motivated by prize mechanics over guaranteed low yield | **Validated** | UK Premium Bonds: £122bn+ AUM, 22M+ bondholders — the largest savings product in the UK by volume |
| On-chain prize-linked savings is viable and users exist | **Validated** | PoolTogether: deployed on-chain PLSA since 2019, reached ~$40M peak TVL — proves technical viability and DeFi-native user demand |
| DeFi yield is too complex for mainstream retail | **Assumed** | Widely cited as adoption barrier; no proprietary user research yet |
| Stablecoin yield on Aave/Morpho is sufficient to fund meaningful prizes | **Validated (conditionally)** | Modelling in `01-idea-brief.md`: 5% APY at $10M TVL = $39.5k/month prize pool; yield has ranged 2–12% over past 3 years |
| Existing PLSA products have not served this user at scale | **Validated** | PoolTogether remains DeFi-native; US-based SaveUp and PrizePool failed to scale (reasons unclear without deeper research) |
| Users will maintain deposits for draw eligibility | **Assumed** | Inferred from Premium Bonds retention data; not validated in a DeFi context |

**Research gaps**:
- [ ] Why did SaveUp, PrizePool, and PoolTogether fail to scale to mainstream — was it CAC, prize pool size, UX, or regulatory friction?
- [ ] What is the minimum prize amount that drives deposit behaviour change (from "interesting" to "I should actually do this")?
- [ ] How do crypto-curious users currently think about stablecoin savings risk vs. bank account risk?

---

## Root Cause Analysis

- **Surface**: Bank savings rates are low and boring; DeFi yields are higher but complex and scary
- **Underlying**: Interest, distributed as a small percentage return, provides no psychological event — there is no moment of "I won something." The reward mechanism is invisible and accumulates too slowly to be motivating at retail deposit sizes
- **Root**: Human reward psychology responds disproportionately to variable reward (the chance of an outsized win) vs. guaranteed small rewards — this is the same mechanism as lottery/casino behaviour, but the premium bonds model captures it with *zero downside* (principal always returned). No on-chain product has exploited this mechanic at a mainstream UX level.

---

## Problem Scope

**In scope**:
- The experience of depositing stablecoins and holding them in a yield-generating pool in exchange for prize draw entries
- Monthly prize draws funded by pooled vault yield, with a tiered prize structure
- Principal return on withdrawal (no-loss)
- Transparent, verifiable draw mechanics

**Out of scope**:
- Active trading, leveraged yield strategies, or yield optimisation that requires user input
- Non-stablecoin collateral at POC stage
- B2B treasury management or vault curation as a standalone product
- Multi-chain support at POC

**Adjacent problems we're explicitly not solving**:
- General DeFi yield aggregation / portfolio management
- Cross-border payments or remittance
- Crypto on-ramp or stablecoin acquisition (integrate, don't build)

---

## Hypothesis

If we offer a no-loss, prize-draw savings product on-chain with a clean UX that abstracts DeFi complexity, crypto-curious retail savers will deposit stablecoins and maintain balances to remain eligible for monthly draws — generating TVL, protocol revenue from yield management fees, and a flywheel of larger prizes → more deposits.

- **User outcome**: User deposits savings they previously kept in a bank account or idle stablecoins, feels engaged by monthly draw events, and experiences crypto savings as compelling rather than complex
- **Business outcome**: Protocol TVL reaches $5M+ within 6 months of launch, generating meaningful prize pool and initial protocol fee revenue; TVL growth driven by word-of-mouth prize wins
- **Falsification**: If users deposit but consistently withdraw within 30 days (before their first draw), prize amounts are too small or trust in the protocol is too low. If we cannot reach $1M TVL within 90 days of launch, acquisition cost or product-market fit assumptions are wrong.

---

## Debate Record

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | PoolTogether precedent (regulatory), audit timeline, yield floor risk |
| CPO | Conditional support | PoolTogether differentiation story; TVL critical mass; revenue modest until $10M+ |
| PM | Conditional support | Two distinct user types need resolution; compliance as first-class requirements |
| UX | Conditional support | Trust signals and onboarding friction are the product's hardest UX problems |

**Gate**: [x] Debate complete [x] CPO supports (conditional) [x] Proceed to Step 2.5 approved (conditional)

---

## Step 2 Debate

### Debate: Problem Statement — Step 2

**Participating personas**: Devil's Advocate (mandatory, first), CPO, PM, UX

---

#### Devil's Advocate

**[Regulatory classification]**: The team has assumed that a gambling/casino license and legal wrapper are "obtainable and in-progress" — but this is not the same as obtained. This product holds user funds and runs prize draws. In most common-law jurisdictions (UK, US, Australia), operating a prize draw funded by financial deposits without specific regulatory approval is illegal, and the no-loss framing alone does not exempt it from lottery or financial services regulation. PoolTogether itself received a SEC subpoena in 2022 arguing that yield-bearing prize pool positions were unregistered securities — the case was eventually dropped, but it illustrates the real exposure. — **Question for the team**: Which specific jurisdiction is the launch target, and has the compliance resource confirmed that the proposed legal wrapper (gambling/casino license) is the *right* structure for a savings product — not just a lottery product?

**[DeFi protocol dependency — yield floor]**: This product's core value proposition collapses if Aave/Morpho stablecoin APY falls below a threshold. In 2023, USDC deposit yields on Aave dropped below 1% for extended periods. At 1% APY on $10M TVL, the monthly prize pool is ~$8,300 — barely enough for a compelling grand prize. This is not a hypothetical: it has happened recently. — **Question for the team**: What is the minimum APY below which the product suspends draws or provides an alternative value proposition, and is this communicated clearly in the product mechanics?

**[PoolTogether as direct precedent]**: PoolTogether is functionally identical in mechanic: yield → prize pool → no-loss draw → monthly prizes. It launched in 2019, has been running for 5+ years, and has *not* achieved mainstream adoption despite significant marketing and an active community. It peaked at ~$40M TVL and has declined significantly since. The team must be able to answer why *this* product succeeds where PoolTogether has not — not just "better UX" (PoolTogether has a clean UX), but a structural differentiation argument. — **Question for the team**: What specific advantage does this product have over PoolTogether that will drive meaningfully different adoption outcomes?

**[Smart contract audit as a hard launch dependency]**: This product holds user funds in smart contracts. It cannot launch without a security audit. Reputable audits for DeFi protocols with this complexity take 4–8 weeks and cost $30–100k. This is a hard dependency that must be scoped into the 3-month build timeline — it is not a "ship first, audit later" situation given the principal-safety promise. — **Constraint (not a blocker)**: Audit must be scoped and contracted before user stories are finalised. If audit availability cannot be confirmed within the 3-month window, the launch date slips, not the audit.

**[Principal safety communication risk]**: The product promises no loss of principal. But stablecoin depegs (USDC briefly lost its $1 peg in March 2023) and Aave/Morpho bad debt events are real risks. The "insurance/hedge" assumption in the brief needs a specific mechanism — who is the counterparty, what does it cost, and does it actually cover the risk vectors? — **Constraint**: Insurance/hedge mechanism must be specified before PRD. "Assumed possible" is not sufficient for a financial product with an explicit principal-safety promise.

**Verdict**: **Conditional** — no hard blockers given the stated assumptions (license in progress, no-loss framing, stablecoin collateral), but four conditions must be addressed before Step 3 begins: (1) specific jurisdiction confirmed and regulatory structure validated by the compliance resource, (2) PoolTogether differentiation narrative explicitly stated, (3) yield floor policy defined, (4) audit timeline scoped and contracted.

---

#### CPO Perspective

The problem is real, the market analogy is the strongest possible (£122bn+ proven demand), and the on-chain mechanic is feasible. I support this as a product direction.

The PoolTogether comparison is the central strategic question, not just a DA concern. PoolTogether has been available for 5 years and hasn't broken into mainstream savings. But I don't think that means the problem is unsolvable — it means PoolTogether failed at the distribution and UX layer, not the mechanic. Their product remains DeFi-native: you need to understand wallets, connect MetaMask, navigate a DeFi protocol. Our opportunity is specifically to build this for users who don't know what Morpho is. If the onboarding experience is "sign up, add funds via card or bank transfer, you're in the draw" — that's a different product than PoolTogether, even if the underlying mechanic is identical.

Revenue concern: At the fee rates modelled (5–10% of yield), the protocol generates meaningful revenue only at $25M+ TVL. At $10M TVL we're looking at $25–50k/year — that's not a business, it's a prototype. The TVL flywheel needs to reach $25M+ to be commercially significant. This means the GTM and growth strategy is as important as the product itself. We need a clear answer at Step 2.5 on whether demand validation supports that TVL ceiling.

**Verdict**: **Conditional support** — proceed to 2.5 demand validation. Step 3 cannot begin without: (1) explicit PoolTogether differentiation strategy (distribution + onboarding, not just UX), (2) TVL target and growth assumption that reaches commercial significance within 12 months.

---

#### PM Perspective

The problem statement is well-formed. Frequency (continuous) and severity (behavioural + financial opportunity cost) are both clearly stated. The evidence table is honest about what's validated vs. assumed.

The user definition needs sharpening before Step 3. We've named "crypto-curious retail saver" but there are meaningfully distinct users inside that category:

- **User A**: Has crypto already (stablecoins, ETH on-chain), understands wallets, wants gamified yield. Minimal onboarding friction. Primary driver: "this is better than vanilla DeFi yield."
- **User B**: Has fiat savings, curious about crypto, familiar with Premium Bonds. High onboarding friction (wallet creation, stablecoin acquisition, bridge, deposit). Primary driver: "this feels like something I understand and I might win."

These two users have different journeys, different trust requirements, and different feature needs. For a 3-month POC, we should pick one and build for them. User A is faster to build for (simpler onboarding). User B is the larger market opportunity but adds 60–90 days of onboarding product work.

Compliance requirements from the DA's review must appear as explicit requirements in the PRD — not in a "regulatory considerations" section that gets deprioritised. KYC/AML, jurisdiction-specific disclosure language, prize draw legal mechanics — these are first-class functional requirements.

**Verdict**: **Conditional support** — proceed, but Step 3 must open with a decision on primary user type (User A or User B), and compliance requirements from DA's Conditional conditions must be tracked as PRD blockers.

---

#### UX Perspective

The problem framing resonates strongly. "Savings is boring" is not a new insight, but the prize mechanic is a genuinely compelling answer to it — and it maps to a mental model users already have (lottery, Premium Bonds) rather than requiring them to learn a new one. That's a big UX advantage over raw DeFi products.

Three UX concerns:

**Trust signals are the product.** Users are being asked to put real money into a smart contract they can't inspect, run by a team they don't know, promising they won't lose their principal. Every element of the experience — brand, copy, how the draw is run, how prizes are paid out — must earn trust before a single dollar is deposited. This isn't a design polish question; it's the core UX design challenge. PoolTogether has struggled with this for years (their "prize savings" framing hasn't resonated with non-DeFi users). We need to answer: what specifically builds trust for our target user?

**The inter-draw experience is under-designed.** Users deposit, then wait 30 days for a draw. That's a long engagement gap. What do they see when they log in between draws? Just "your deposit: $2,000 | draws remaining: 14 days"? That's not a product, that's a ledger. The UX between draws — countdown, historical winners, estimated prize pool, social proof — determines whether users stay engaged or forget they even have an account.

**First-time user flow is the hardest design problem.** If we're targeting User B (crypto-curious fiat saver), the onboarding path has 5+ steps before they're in a draw: learn what stablecoins are, acquire them, create a wallet or use an embedded one, approve the contract, deposit. Each step is a drop-off point. We need to decide at Step 3 whether we're solving that full journey (3-month timeline stretch) or whether we're launching for User A (already on-chain) and adding User B onboarding in v2.

**Verdict**: **Conditional support** — proceed to 2.5. Before Step 3, confirm which user type is primary. Trust signal design and inter-draw engagement must be in scope at Step 3, not deferred to UX polish.

---

### Tensions

1. **CPO + DA vs. timeline**: CPO wants to reach $25M+ TVL for commercial significance; DA flags smart contract audit as a hard 4–8 week dependency. At a 3-month build clock, these two constraints together are very tight. Either the audit process starts immediately (before user stories are even written) or the 3-month target is aspirational, not contractual.

2. **User A vs. User B**: CPO sees the mainstream (User B) as the differentiation from PoolTogether and the only path to meaningful TVL. PM and UX both flag that User B requires 60–90 days more onboarding product work, which conflicts with the 3-month constraint. This is not resolved and requires a decision.

3. **PoolTogether differentiation**: CPO says "distribution + onboarding." DA says "you need to actually answer this, not assert it." If PoolTogether has tried the same distribution plays and failed, asserting "better UX" is not sufficient. The demand validation step (2.5) must specifically test whether the "crypto-curious fiat saver" user will actually engage — not just whether DeFi users want another yield product.

---

### Synthesis

The problem is real, validated by strong analog evidence (Premium Bonds, PoolTogether), and worth pursuing. The regulatory conditional is manageable given stated assumptions (license in progress) but must be confirmed before Step 3. The commercial viability requires $25M+ TVL, which means the demand validation at 2.5 must test *mainstream appetite*, not just DeFi user appetite.

The most important unresolved question going into Step 2.5 is the user type decision (User A vs User B), because this determines whether this is a DeFi product with gamification or a mainstream savings product with a DeFi backend. The two require different GTM, different onboarding investment, and different timelines.

---

### Gate: Proceed to Step 2.5?

**Conditional** — proceed to Step 2.5 (Demand Validation) with the following conditions tracked as blockers for Step 3:

1. **Jurisdiction + regulatory structure confirmed** by the compliance resource (not assumed)
2. **PoolTogether differentiation** explicitly stated — what structural advantage does this product have?
3. **Yield floor policy** defined (minimum APY below which draws are suspended or the product adapts)
4. **Smart contract audit** scoped and timeline confirmed before user stories begin
5. **Primary user type decision** — User A (crypto-native, simple onboarding) or User B (crypto-curious, full onboarding stack) — must be made before Step 3
6. **Insurance/hedge mechanism** for principal safety must be specified before PRD

---

_Project slug_: `defi-prize-savings`
_Step 2 completed_: 2026-02-14
