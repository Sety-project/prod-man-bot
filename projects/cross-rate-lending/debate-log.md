---
title: Debate Log — Cross-Lend
---

# Debate Log — Cross-Lend

_Running record of all persona debates for this project._

---

## Debate: Idea Brief — Step 1

**Participating personas**: CPO, PM

_Date: 2026-04-01_

---

### CPO Perspective

This is a precisely-defined DeFi infrastructure play with a quantifiable value proposition — not a vague "capital efficiency" narrative. The worked example shows ~100bps of headroom between single-protocol and cross-protocol funding costs, split between Maker, Taker, and protocol. That's a testable thesis.

**What I like:**

The risk model is dramatically simpler than I initially expected. The same-asset constraint (BTC in, BTC-denominated receipt tokens throughout) eliminates directional price risk entirely. The zero-liquidation-threshold design — where bad debt only accrues via interest rate drift between blue-chip protocols — means decades before material losses at current spreads. No liquidation engine. No price oracles. The oracle is the underlying protocol's smart contract exchange rate. This removes enormous complexity and attack surface.

The moat thesis is honest: liquidity, not embedded knowledge. TVL locked in the protocol is the moat. That's defensible but fragile — a better-capitalised competitor can out-incentivise you. The stablecoin vault (Shape C, GLP/HLP model) is the right v2 play to add a second moat layer and a fee-generating product on top of the primitive.

**My concerns:**

1. **100bps is thin.** After the protocol fee f and the rate curve price X, both Makers and Takers need to find their share meaningful. If the Maker gets 30bps, the Taker saves 50bps, and the protocol takes 20bps — are those numbers enough to change behaviour? Especially for Makers who take on additional smart contract risk and withdrawal queue seniority loss for 30bps? This needs modelling at realistic fee splits.

2. **Liquidity moat is real but rent-able.** A well-funded competitor (or Morpho itself) could launch a similar product with emission incentives and out-TVL us within months. The defence must be speed-to-market plus the stablecoin vault (Shape C) creating structural stickiness. The 3-month clock matters here.

3. **Revenue at realistic TVL is tiny.** Protocol fee f on ~100bps of rate differential, applied to TVL. At $10M TVL, even a 20bps fee is $20K/year. This is not venture-scale until TVL reaches $100M+. The business case at Step 2.3 must model this honestly and explain the path from launch TVL to revenue-viable TVL.

4. **The non-participant subsidy observation is interesting but dangerous.** Subsidising non-Cross-Lend Morpho lenders with emissions because they're junior to the stability pool — this creates an obligation before the protocol has revenue. Park this for v2 incentive design.

**Verdict**: Support — the economics are testable, the risk model is elegantly simple (no oracles, no liquidation engine), and the strategic fit is strong. Conditions: (1) fee split modelling at realistic X and f values must show meaningful incentive for both Makers and Takers, (2) path from launch TVL to revenue-viable TVL ($100M+) must be articulated, (3) stablecoin vault (Shape C) sequencing must be planned as moat reinforcement.

---

### PM Perspective

The idea brief has been significantly strengthened by the detailed liquidation scenario and risk analysis. What was previously flagged as the hardest open question — liquidation cascading — now has a concrete answer: set liquidation threshold to zero, rely on the same-asset constraint to prevent price-based liquidation, and accept that bad debt from rate differential drift would take decades. This is a bold design choice that massively simplifies the protocol.

**What's well-specified:**
- The Maker/Taker flow is clear, including the role of the protocol fee f distinct from the rate curve price X.
- The oracle strategy is resolved: use underlying smart contract exchange rates. No oracle governance needed.
- Lender (Maker) risk is honestly articulated: junior to non-Cross-Lend lenders in a withdrawal queue, incremental exposure to anticipated bad debt.
- Liquidator mechanics are concrete: seize aBTC, withdraw from Aave, bridge if needed, deposit on Morpho. No slippage, no market risk — all same-asset BTC.

**What needs sharpening:**

1. **The "3.50% net cost" on single protocols needs clearer derivation.** The brief shows Aave at 3.50% and Morpho at 3.50% — but with different underlying rates (Aave BTC lend 1% / USDC borrow 4.50%, Morpho BTC lend 2% / USDC borrow 5.50%). Both net to 3.50% (borrow − lend), which validates the worked example. However, this assumes the user is simultaneously lending BTC and borrowing USDC on the same protocol. If the user only borrows USDC (posting BTC as collateral without a separate lending position), the cost is just 4.50% or 5.50%. The Step 2 problem statement must specify which user flow is the baseline comparison.

2. **Stability fund is underspecified.** It's mentioned as a backstop for the tail risk of Aave utilisation preventing withdrawal. But: who capitalises it? How large? Is it a DAO treasury, insurance fund, or protocol-owned liquidity? This is a first-class economic design question, not a footnote.

3. **The Taker's multi-step flow still needs transaction-level specification.** The user lends BTC on Morpho (tx1), borrows aBTC on Cross-Lend (tx2), then borrows USDC on Aave using aBTC (tx3). What is the user's state if tx2 succeeds but tx3 fails (e.g. Aave utilisation cap reached)? The Taker has borrowed aBTC and is paying X bps but has no funding position. Failure states must be specified.

4. **The ICP is now bifurcated** — yield optimisers (Makers) and leveraged position managers / basis traders (Takers). These are different users with different motivations, different onboarding, and different retention drivers. The Step 2 problem statement must treat them as separate user segments with separate value propositions.

5. **Compliance classification**: A protocol routing capital flows between Aave and Morpho to exploit rate differentials may look more like a brokerage or clearing function than a lending protocol. This changes the regulatory surface. Must be assessed at Step 2.

**Verdict**: Support — the brief is unusually precise for Step 1, with the liquidation and oracle questions largely resolved by the detailed mechanics. Conditions: (1) baseline comparison (single-protocol cost) must be precisely defined, (2) stability fund design must be scoped as a first-class economic question, (3) transaction-level failure states for the Taker flow, (4) Maker and Taker treated as separate user segments at Step 2, (5) compliance classification assessed.

---

### Tensions

- **CPO vs. PM on revenue viability**: CPO flags that protocol fee f on ~100bps differential at realistic TVL is tiny — potentially not venture-scale until $100M+ TVL. PM focuses on whether the fee split is enough to motivate individual Makers and Takers. Both are valid: the macro question (is this a business?) and the micro question (will users bother?) both need answering at Step 2.3.
- **Stability fund**: CPO sees the emission subsidy for non-participants as a v2 concern. PM sees the stability fund itself as underspecified for v1. Both point to the same gap: the protocol's capital structure and backstop mechanism need dedicated design, not a passing mention.
- **Moat fragility**: CPO is explicit — liquidity moats are rent-able. The stablecoin vault (Shape C) is the moat reinforcement play. PM doesn't challenge this but implicitly raises it via the compliance angle: if the vault adds regulatory complexity, the moat reinforcement path may be slower than assumed.

### Synthesis

The idea brief is strong and unusually detailed for Step 1. The core insight — that same-asset constraint eliminates price risk and enables a zero-liquidation-threshold design with no oracles — dramatically simplifies what initially appeared to be a complex lending protocol. The economic model is precise and testable.

The central risk is commercial: 100bps of headroom, split three ways, may not generate enough incentive for Makers or enough revenue for the protocol at realistic TVL levels. This is a quantitative question that Step 2.3 must answer with modelled fee splits and TVL projections.

The stablecoin vault (Shape C) is correctly identified as the v2 moat play — it transforms a thin-margin rate arbitrage venue into a yield-bearing product with structural stickiness. Sequencing this is strategically important.

### Gate: Proceed?
- **Yes** — brief is complete with detailed economic model and risk analysis. Ready for Step 2 with conditions carried forward.

---
