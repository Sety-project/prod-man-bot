---
title: "Battle Card: Chaos Labs"
project: defi-risk-ratings
generated: 2026-03-11
---

# Battle Card: Chaos Labs

> **New discovery** — not in 02.3 analysis. Significant omission.

## Snapshot
- **Website**: chaoslabs.xyz
- **Founded**: 2021 [Data]
- **Funding**: $55M Series A (Galaxy, PayPal Ventures led) [Data: Chaos Labs blog]
- **Team size**: ~50–100 [Estimate]
- **Pricing**: B2B service contracts with major protocols; pricing not disclosed [Data gap]
- **Threat level**: **Medium-High** — direct competitor to B2B protocol risk management; live on Aave; building "risk oracle" infrastructure that converges with our B2B value prop

---

## What They're Good At (honest)

1. **Risk oracle infrastructure — live on Aave, GMX, Ethena.** Chaos Labs' Edge Risk Oracle is deployed on Aave, dynamically adjusting supply and borrow caps in real time based on market conditions. This is not just risk advisory — it's automated, on-chain risk management integrated at the protocol parameter level. They've secured $2.1B+ in value across 88 markets. [Data: Chaos Labs blog, Aave governance]

2. **$55M in institutional backing.** Galaxy and PayPal Ventures leading a $55M Series A signals institutional confidence in the risk oracle category. This is well-capitalised for sustained product development, sales, and distribution. [Data: Chaos Labs Series A announcement]

3. **Track record with major protocols.** $860B cumulative trading volume, $25B in loans secured, $35M in incentives optimised — these are proof points from real deployments, not projections. [Data: Chaos Labs website]

4. **"Next-generation oracle" positioning.** Their Edge product positions as "risk oracle" — combining price feeds with real-time risk assessment and automated circuit breakers. This is a direct evolution of the oracle infrastructure layer toward risk management. Their 2024 Aave deployment was described as "Risk Oracles: One Step Beyond Price Oracles." [Data: Chaos Labs blog]

---

## Exploitable Weaknesses

1. **Protocol-facing, not user-facing.** Chaos Labs' Edge Risk Oracle adjusts protocol parameters automatically — it serves protocol risk optimisation, not retail user allocation decisions. A DeFi power user can't query "what is the risk score for Aave?" via Chaos Labs. They might not know Chaos Labs exists. [Data: product positioning; Assumption about user-facing gap]

2. **No financial accountability for analysts.** Like Gauntlet, Chaos Labs provides risk management as a service. If their parameter recommendations miss a risk event, they bear no financial consequence. Our stake-backed model creates accountability that their service model cannot replicate. [Assumption: no staking/slashing found in Chaos Labs model]

3. **High-end pricing excludes mid-market.** Deploying Edge Risk Oracles on Aave implies a major protocol relationship. Mid-market protocols ($10M–$500M TVL) likely cannot access or afford Chaos Labs' services. [Estimate: based on enterprise integration complexity and institutional client roster]

4. **Infrastructure complexity = slow integration.** Edge Risk Oracle is infrastructure-level — not a simple API call. Integrating it requires protocol-level governance decisions, parameter changes, and on-chain contract upgrades. A mid-market protocol team wanting "put risk scores in our UI" needs a simpler solution. [Assumption: based on described integration complexity]

---

## Why We Win

- **User-facing vs. protocol-parameter-facing**: Chaos Labs adjusts Aave's borrow caps automatically; we tell users whether Aave is safe to deposit in. Different products serving different needs.
- **Mid-market accessibility**: Our $500–$2K/month B2B API is accessible to protocols that can't get a Chaos Labs engagement.
- **Stake-backed accountability**: Our ratings carry financial consequences for the rater; Chaos Labs' models do not.
- **Simpler integration**: A risk score API that a protocol team can embed in their UI in a sprint vs. an infrastructure-level oracle requiring governance approval.

---

## Counter-Arguments

**"Chaos Labs is deployed on Aave — if protocols trust Chaos Labs for risk, why would they also integrate your ratings?"**
Response: Chaos Labs provides automated parameter optimisation for protocols (internal risk management). We provide user-facing risk scores that protocols can display to their depositors (external trust signal). These are complementary, not competing. A protocol using Chaos Labs for parameter management could also display our stake-backed ratings to users — "we use Chaos Labs internally, and here's an independent stake-backed risk score for you to review."

**"Chaos Labs has $55M and major protocol relationships — you're starting from zero."**
Response: We're targeting a different market segment. Chaos Labs serves Aave, GMX, Ethena — top-tier protocols. We're targeting mid-market protocols ($10M–$500M TVL) that can't access Chaos Labs.

---

## Watch Items

1. **User-facing product launch**: If Chaos Labs builds a consumer risk dashboard or API for retail users, threat level escalates to High.
2. **Mid-market pricing tier**: If they introduce a simpler integration product for smaller protocols, they move directly into our target segment.
3. **Staking/accountability layer**: If Edge adds a mechanism where their risk analysts stake capital behind recommendations, this partially replicates our wedge.
4. **Additional oracle integrations**: Edge Risk Oracle is building the "risk oracle" category — if this becomes a standard DeFi primitive, Chaos Labs could own the infrastructure layer.

---

*Sources: [Chaos Labs Series A](https://chaoslabs.xyz/posts/chaos-labs-series-a-announcement), [Edge Risk Oracle on Aave](https://chaoslabs.xyz/posts/edge-risk-oracles-dynamic-caps-now-live-on-aave), [Introducing Edge](https://chaoslabs.xyz/posts/introducing-edge-the-next-generation-oracle), [Ethena/Chaos Labs — CoinDesk](https://www.coindesk.com/tech/2025/02/25/usde-issuer-ethena-labs-integrates-chaos-labs-edge-proof-of-reserves-oracles-to-strengthen-risk-management), [Aave governance — Chaos Labs Risk Oracles](https://governance.aave.com/t/chaos-labs-risk-oracles/17216)*
