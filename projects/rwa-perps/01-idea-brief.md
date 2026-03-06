---
title: Idea Brief — RWA Perps
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: RWA Perps — an onchain perpetual DEX using RWA price feeds and oracles.

**Restated for clarity**: A decentralised exchange for perpetual futures contracts where the underlying assets are real-world instruments (commodities, equities, forex, or indices), with prices sourced from RWA-specific oracles — enabling onchain, permissionless, leveraged exposure to markets that previously required institutional or brokerage access.

---

## Initial Framing

### What problem might this solve?

Crypto-native traders and DeFi participants cannot take leveraged positions on real-world asset prices (gold, S&P 500, oil, EUR/USD) in a permissionless, self-custodial way — they must use centralised brokers, accept custodial risk, or forgo this asset class entirely. Existing perp DEXes (dYdX, GMX, Gains Network) support crypto assets but offer thin or no RWA coverage.

### Who might this be for?

Initial hypothesis: crypto-native power users (Segment 2 from `company/target-market.md`) who already trade onchain and want access to TradFi-correlated assets without leaving the DeFi ecosystem. Secondary hypothesis: retail DeFi users (Segment 1) seeking diversified, leveraged exposure beyond crypto. The product likely starts with Segment 2 — they are already onchain, already comfortable with perp mechanics, and have the highest willingness to try new DEX infrastructure.

### What would success look like?

- For the user: Ability to open a 5x long position on gold or EUR/USD directly from a Web3 wallet, with onchain settlement, without a broker or KYC gatewall (jurisdiction dependent).
- For the company: Trading fee revenue (taker/maker fees + funding rate spread) from day one of MVP launch; natural extension of the existing tokenised commodities DEX user base.

### How might it create value?

- For the user: Permissionless access to leveraged exposure on RWA prices; portfolio diversification without leaving DeFi; self-custodial with no counterparty default risk from a broker.
- For the company: High-margin transaction fee revenue (perp DEXes generate significantly higher fee income per dollar of volume than spot DEXes); strategic extension of the existing commodities DEX position; potential for cross-product liquidity synergies.

---

## Product Shape Disambiguation

> Before expanding this idea, strip the product type from the 1-liner and enumerate the shapes that could address the underlying problem.

**The underlying problem** (no product type, no solution):
> Traders cannot access permissionless, self-custodial, leveraged exposure to real-world asset prices — leaving them forced to use centralised brokers (with custodial risk and access restrictions) or forgo RWA price exposure in DeFi entirely.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| Perpetual DEX (chosen) | Onchain perp futures contracts on RWA price feeds; continuous markets with funding rates | Users want leveraged directional exposure; high trading frequency; familiar DeFi UX | — (chosen) |
| Options / structured products | Onchain options or vault-based structured products on RWA prices | Users want defined-risk profiles or yield-enhanced exposure | Higher protocol complexity; longer build; smaller current DeFi user base for options |
| Synthetic yield positions | Vault products that provide long/short RWA exposure packaged as yield | Users prioritising capital efficiency and yield over active leverage | Conflates leverage trading with yield — different ICP; lower urgency; revenue model is murkier |
| Prediction markets | Binary or scalar markets on RWA price outcomes at future dates | Simpler regulatory framing; event-driven use cases | Not capital-efficient; lower trading frequency; poor fit for the continuous-market mental model most perp traders have |

**Shape chosen for this pipeline run**: Perpetual DEX — because the target user (crypto-native perp trader) already understands perp mechanics, the revenue model (trading fees + funding rate spread) is proven and immediately monetisable, and the company's existing commodities DEX provides both user distribution and domain expertise that directly transfers.

**Analogy check**: The product is implicitly analogous to GMX or Gains Network "but for RWAs." This analogy holds in terms of product mechanics (perp DEX, liquidity pool, oracle-dependent mark price) and user mental model. Where it misleads: GMX/Gains operate on crypto-only assets with deep, manipulation-resistant Chainlink oracle coverage. RWA price oracles are thinner, newer, and potentially more manipulation-prone — the oracle risk profile is materially different and must not be inherited from the crypto-perp assumption. Also, regulatory treatment of RWA perps may differ from crypto perps in relevant jurisdictions; the GMX analogy can obscure this.

---

## Initial Assumptions

1. Reliable, manipulation-resistant oracle infrastructure exists (or can be integrated within 3 months) for the specific RWA assets we target — e.g. Pyth, Chainlink DECO, Redstone, or institutional data provider integrations.
2. Crypto-native traders have latent demand for leveraged RWA price exposure onchain — and that this demand is large enough to generate meaningful trading volume from MVP.
3. Perpetual futures mechanics (funding rate, mark price, liquidation engine) can be implemented for RWA assets without prohibitive oracle latency or manipulation risk at POC scale.
4. The product can be structured to operate in at least one accessible jurisdiction, or offered in a permissionless context where the legal exposure is acceptable to the company (requires compliance assessment).
5. We can build on top of existing perp protocol primitives (e.g. fork or integrate an existing perp engine) rather than building all settlement/liquidation logic from scratch — preserving the 3-month timeline.
6. The liquidity model (peer-to-pool vs. order book vs. virtual AMM) can be defined and bootstrapped with a manageable initial capital commitment.

---

## Open Questions Before Step 2

1. **Which specific RWA assets do we target first?** — Gold and EUR/USD are the most oracle-mature; equities (S&P 500) introduce US regulatory complexity. Asset selection shapes oracle vendor, regulatory profile, and ICP sharpness simultaneously.
2. **What jurisdiction or legal structure governs this?** — RWA perps are derivatives. In most regulated jurisdictions, offering derivatives to retail users requires licensing. Is this a fully permissionless protocol (no operator liability claim) or a regulated product? The answer determines the entire GTM approach. This is the Devil's Advocate's primary agenda item at Step 2.
3. **What is the liquidity model?** — Peer-to-pool (GMX-style), hybrid order book (dYdX-style), or synthetic/vAMM (Gains-style)? Each has a different capital requirement, bootstrap strategy, and smart contract complexity profile.
4. **Can we leverage the existing commodities DEX user base and liquidity?** — If existing DEX LPs can provide liquidity to the perp pool, the bootstrap problem is materially easier. Requires architectural assessment.
5. **What oracle providers are viable for RWA price feeds at MVP?** — Pyth Network has some RWA coverage; Chainlink and Redstone expanding. Need a specific answer before Step 4 (feasibility check).

---

## Strategic Signals

- **Rough alignment with company vision**: High — directly extends "tokenisation of real-world assets" strategic bet and democratises access to leveraged TradFi exposure.
- **Rough alignment with ICP**: High — natural extension of both Segment 1 (retail DeFi / democratised finance) and Segment 2 (crypto-native power users).
- **New capability required**: Partial — deep DeFi/EVM expertise is in-house; RWA oracle integration and perp-specific smart contract architecture (liquidation engine, funding rate mechanics) may require specialist input or a proven OSS base.
- **Estimated complexity**: High — perp DEX smart contracts are among the most complex in DeFi; oracle risk management is non-trivial; regulatory question is materially unresolved.
- **AI replication test**: No — onchain perp DEX infrastructure, smart contract security, and RWA oracle integration cannot be demoed credibly over a weekend by a dev with agentic tooling. The protocol mechanics, security audit requirements, and oracle plumbing require genuine DeFi engineering depth.
- **Embedded knowledge signal**: Mixed — the smart contract architecture draws on existing protocol patterns (GMX, Gains, dYdX), but the specific RWA oracle selection, risk parameterisation (max leverage, liquidation thresholds for less liquid RWA assets), and liquidity design are genuine embedded knowledge if done well.
- **18-month durability**: Likely — onchain protocol infrastructure (smart contracts, liquidity networks, trading history) has real switching costs. If the protocol achieves meaningful TVL and trading volume, durability is strong. The oracle layer is the most exposed to disruption; a partnership or co-development with a leading RWA oracle provider would harden this.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly.

---

_Project slug_: `rwa-perps`
_Created_: 2026-03-06
