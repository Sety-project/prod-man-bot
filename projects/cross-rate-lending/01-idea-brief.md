---
title: "Idea Brief — Cross-Lend"
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: A DeFi lending protocol that accepts receipt tokens from a "Maker protocol" (e.g. aTokens from Aave, cTokens from Compound) as collateral, enabling "Takers" to borrow same-asset receipt tokens from a different protocol and exploit cross-protocol interest rate differentials to achieve cheaper funding costs than either protocol offers alone.

**Restated for clarity**: A two-sided protocol with Makers and Takers that exploits interest rate differentials across DeFi lending protocols. Makers deposit receipt tokens (e.g. aBTC from Aave). Takers borrow those receipt tokens for X bps — determined by a dynamic rate curve, paid in aBTC — then use the borrowed receipt token's borrowing capacity on the originating protocol to access a funding token (e.g. USDC) at a cheaper all-in cost than any single protocol can offer. The collateral and the borrow are always denominated in the same underlying asset token (e.g. BTC), which constrains risk. The spread saved vs. single-protocol funding is split between the Maker (who earns X on their otherwise-idle receipt token), the Taker (who gets cheaper funding), and the protocol (which takes a cut of X).

---

## Economic Model (Worked Example)

**Setup** — two lending protocols with different rates on the same assets:

| Protocol | BTC Lend Rate | BTC Borrow Rate | USDC Lend Rate | USDC Borrow Rate |
|---|---|---|---|---|
| Aave | 1.00% | 1.50% | 4.00% | 4.50% |
| Morpho | 2.00% | 2.50% | 5.00% | 5.50% |

_(Assumes borrow = lend + 50bps on both protocols)_

**Without the protocol** — a user wanting to borrow USDC against BTC on a single protocol:
- On Aave: post BTC, borrow USDC → net cost = 3.50% cost
- On Morpho: post BTC, borrow USDC → net cost = 3.50% cost

**With the protocol** — cross-protocol arbitrage flow:
1. **Taker** lends BTC on Morpho → earns 2.00%
2. **Taker** borrows aBTC (Aave receipt token) from the cross-rate protocol → pays X bps (dynamic curve)
3. **Taker** uses aBTC's borrowing capacity on Aave to borrow USDC → pays 4.00% + 0.50% = 4.50%
4. **Taker's all-in cost**: 4.50% + X% − 2.00% = **2.50% + X%**

**Value created**: If X < 1.00% (100 bps), the Taker pays less than the 3.50% single-protocol cost. That 100 bps of headroom is split three ways:
- **Maker**: earns X bps - protocol fee f on receipt tokens on top of the lending rate he already gets.
- **Taker**: pays (2.50% + X%) vs. 3.50% — saves (1.00% − X%)
- **Protocol**: takes protcol fee f

**The arbitrage exists because**: Different protocols price the same asset differently. BTC yields 2% on Morpho but 1% on Aave, while USDC borrows at 4.50% on Aave vs. 5.50% on Morpho. The cross-rate protocol allows capital to flow through the cheapest path across protocols.

**Liquidation scenarios**: Assuming, as in the example above, the taker uses the protocol to leverage BTC(AAVE)-USDC(Morpho):
- If the taker is liquidated on Morpho (BTC sharply down). Taker no longer has mBTC but his aBTC is still locked. Liquidiation can only occur as rate differential builds up, but this we assume to be very slow given small rates differentials between blue chips protocols. Is say LTV is 95% and liquidity threhold is 97.5% and liquidation penalty is 1%, liquidator would have to withdraw the 97.5% aBTC he seized, withdraw from AAVE, bridge if necessary and then deposit on Morpho. This has no material slippage and no market risk whatsoever since it is all in BTC.
- The oracle is the value of aBTC and mBTC as per the underlying smart contracts. No oracle design and governance needed.
- But in fact we would set the liquidation threshold at zero, ie no liquidation occurs until the full aBTC is depleted by interest payments. 
- Cross-lend itself may have bad debt in the scenario above but it would take decades to occur.; interest rate differential spikes are short liv.
- If AAVE utilization is so high that there is no available liquidity left ot withdraw. Cross lend stability fund would have to pay BTC to deposit on Morpho and refund the lender, but this is theoretical as it would take many years at current rate spreads.
- The Lender has deposited its mBTC in the contract, hence has not been able to borrow against it on Morpho. no risk scenario here.
- Lender is more exposed to a looming Morpho bad debt because he is likely to be unable to withdraw his mBTC from cross lend, and hence his BTC from Morpho. Note that his exposure to an unanticipated bad debt is the same as without using cross lend. So the additional risk is bad debt the lender expect he would have anticipated ahead of other Morpho lenders.
- It is interesting to note that the usage of Cross-lend benefits the lender who do not use it in terms of risk, as they are likley to be able to front run cross lend lenders. They should be subsidized with emissions because they are junior to the stability pool is any (eg AAVE).
---

## Initial Framing

### What problem might this solve?
DeFi lending rates vary significantly across protocols for the same assets. Users who want to borrow a funding token (USDC) against an asset token (BTC) are stuck using a single protocol's rates — even when a combination of protocols would be cheaper. There is no mechanism to arbitrage these rate differentials, even for institutionals.

### Who might this be for?
**Primary**: On the lending side: Yield optimisers. On the borrow side: leveraged position managers, DeFi / CeFi basis traders.

### What would success look like?
- **For Takers**: Measurably cheaper all-in funding cost vs. any single protocol — quantifiable in bps saved per position.
- **For Makers**: Additional yield on idle receipt tokens with no change to their existing protocol position.
- **For the company**: Protocol revenue via a cut of X (the cross-rate spread). Growing TVL in receipt tokens deposited by Makers. Position as the "routing layer" for DeFi capital efficiency.

### How might it create value?
- For the user: Direct, quantifiable cost saving (bps) on leveraged positions; additional yield on idle receipt tokens
- For the company: Protocol revenue (spread on X); TVL-driven network effects; strategic position as cross-protocol infrastructure that becomes more valuable as DeFi fragments across chains and protocols

---

## Product Shape Disambiguation

**The underlying problem** (no product type, no solution):
> DeFi users who want to borrow a funding token against an asset token are forced to use a single protocol's rates, even when combining rates across protocols would be significantly cheaper. No mechanism exists for retail users to arbitrage interest rate differentials across DeFi lending protocols without manual, gas-intensive, operationally complex multi-protocol position management.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| **A — Cross-rate lending protocol (Maker/Taker)** | A two-sided protocol where Makers deposit receipt tokens and Takers borrow them to exploit rate differentials, with a dynamic rate curve setting the price | The core value is in the rate arbitrage mechanics and the protocol is the venue where supply/demand for receipt tokens clears | — (chosen) |
| **B — Rate aggregator / router** | A smart router that automatically finds the cheapest cross-protocol funding path and executes it in one transaction | Users want a "just give me the best rate" UX without understanding the mechanics | Mere tooling, doesn't create fundamental financial value |
| **C — Structured rate product (vault)** | A vault that packages the cross-protocol strategy into a single deposit, abstracting Maker/Taker roles entirely | Users want passive exposure to cross-protocol yield optimisation | Additional feature of the protocol is to back a stable coin with an automated strategy on this venue, following the GLP (but less risky) / or HLP model (but much easier); we would take fees|

**Shape relationship**: Complementary
> Shape A (protocol) is the foundational layer — it creates the venue and the rate curve. Shape B (router) could be layered on top as a UX convenience in v2, routing users through the optimal Maker/Taker path without requiring them to understand the mechanics. Shape A is phase 1 because it establishes the core primitive and captures TVL; Shape B will be skipped to Shae C directly.

**Shape chosen for this pipeline run**: Cross-rate lending protocol (Maker/Taker) — it is the only shape that creates a venue with a dynamic rate curve where receipt token supply and demand clears. No embedded knowledge; the liquidity is the moat. Vaults can be layered on top.

**Analogy check**: The 1-liner references "lending protocol" — this borrows mechanics from established DeFi lending (Aave/Compound-style collateral → borrow) but is structurally different in three ways: (1) collateral and borrow are always the same underlying asset (constraining risk vs. standard cross-asset lending), (2) the collateral is a receipt token from a specific external protocol (introducing protocol dependency risk), (3) the economic value comes from rate differentials, not from interest rate spread on a single asset pair. The "lending protocol" analogy holds for the user-facing mechanics (deposit, borrow, repay, withdraw) but misleads on the risk model (dependency risk), the value proposition (rate arbitrage, not capital access), and the competitive positioning (not competing with Aave/Compound but complementing them).

---

## Initial Assumptions

1. **Persistent rate differentials exist across protocols** — interest rate differences between protocols (e.g. BTC yield on Morpho vs. Aave) are large enough and persistent enough to create a sustainable arbitrage. If rates converge to parity, the protocol's value proposition collapses.
2. **Makers will deposit receipt tokens for incremental yield** — existing Aave/Compound/Morpho depositors will deposit their receipt tokens into a new protocol for X bps of additional yield, despite the smart contract risk of an additional protocol layer.
3. **Same-asset constraint adequately controls risk** — because the collateral and borrow are always the same underlying asset (e.g. BTC in, aBTC out), the primary risk is protocol solvency rather than asset price volatility. This assumption must be validated against edge cases (de-pegging, oracle failure).
4. **The dynamic rate curve (X) can find equilibrium** — a Morpho-style dynamic curve can efficiently price the cost of borrowing receipt tokens based on supply/demand, settling at a level where both Makers and Takers have positive value.
5. **Gas costs don't erode the arbitrage** — the multi-step flow (lend on Morpho → borrow aBTC → borrow USDC on Aave) involves multiple transactions. Gas costs must be low enough relative to position size that the bps saving is meaningful. This likely constrains launch to L2s or requires position size minimums.
6. **Receipt token borrowing capacity is predictable** — the protocol must be able to accurately model how much USDC a Taker can borrow on Aave given X amount of aBTC. Aave's risk parameters (LTV, liquidation thresholds) are public and on-chain, but they can change via governance.
7. **Regulatory classification is navigable** — a protocol that facilitates cross-protocol rate arbitrage via receipt token lending may face different regulatory treatment than a standard DeFi lending protocol.
8. **Smart contract audit is achievable within scope** — the protocol interacts with external protocols (Aave, Morpho) and handles user funds. Audit is non-negotiable but must fit the timeline.

---

## Open Questions Before Step 2

1. **Rate persistence**: How persistent are cross-protocol rate differentials historically? Is there data on BTC/USDC rate spreads between Aave and Morpho over 6–12 months? If rates frequently converge, the arbitrage window may be too narrow.
2. **Which chain at launch?** The multi-transaction flow is gas-sensitive. L2 (Arbitrum, Base) vs. Ethereum mainnet — where is the receipt token liquidity deepest vs. gas cheapest?
3. **Which protocol pair at launch?** The worked example uses Aave and Morpho. Is this the strongest rate differential pair, or would Aave/Compound or Morpho/Spark be better?
4. **Maker incentive vs. smart contract risk**: Receipt token holders already earn yield. What incremental X makes the additional smart contract risk of a new protocol worthwhile? Is there survey data or sentiment data from DeFi users?
5. **Liquidation mechanics**: If the Taker's position on Aave gets liquidated (aBTC collateral sold), what happens to the cross-rate protocol's position? Is the Maker made whole? Who bears the loss?
6. **Rate curve design**: What type of dynamic curve? Morpho-style (utilisation-based) or something novel (cross-rate-based)? This is core IP — needs early design thinking.
7. **Cross-chain potential**: The 1-liner mentions "other protocols / chains." Is cross-chain receipt token lending in scope for MVP, or strictly single-chain with cross-chain as v2?
8. **Regulatory operator question**: Who is the "operator" of a protocol that facilitates cross-protocol rate arbitrage? Does this change the compliance posture vs. a standard lending protocol?

---

## Strategic Signals

- **Rough alignment with company vision**: High — DeFi infrastructure, capital markets composability, programmable settlement. Deep in-house Solidity/EVM and DeFi mechanics expertise.
- **Rough alignment with ICP**: High — directly targets Segment 2 (crypto-native power users) and potentially Segment 6 (B2B protocol partnerships for liquidity routing).
- **New capability required**: No — EVM/Solidity smart contracts, DeFi protocol design, and rate model engineering are core team capabilities.
- **Estimated complexity**: High — involves interaction with multiple external protocols, dynamic rate curve design, liquidation cascading across protocols, oracle integration for receipt token pricing.
- **AI replication test**: No — the value lives in the rate curve design (novel pricing mechanism), risk parameter calibration for cross-protocol positions, TVL bootstrapping, and the protocol's track record of solvency. None of these are replicable by a developer in a weekend.
- **Embedded knowledge signal**: Knowledge — the core IP is the cross-rate curve (how to price receipt token borrowing based on cross-protocol rate differentials), the risk model (how to manage liquidation cascading across protocols), and the operational data accumulated from running the protocol (which rate pairs produce sustainable arbitrage, how utilisation affects the curve).
- **18-month durability**: Likely — DeFi fragmentation across protocols and chains is increasing, not decreasing. As more lending protocols launch, the rate differential surface area grows, making a cross-rate protocol more valuable over time. AI cannot replicate TVL, protocol trust, or rate curve calibration data.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly. The "High" complexity signal is a flag for the Tech Lead at Step 2 — 3-month feasibility needs careful scoping.

---

_Project slug_: `cross-rate-lending`
_Created_: 2026-04-01
