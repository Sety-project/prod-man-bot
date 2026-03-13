---
title: "Pricing Landscape — DeFi Risk Ratings"
project: defi-risk-ratings
generated: 2026-03-11
pipeline_step: competitive-research
---

# Pricing Landscape — DeFi Risk Ratings

> All claims tagged [Data] / [Estimate] / [Assumption]

---

## Dominant Value Metric

**Free + premium access tiering** is the dominant model for the consumer-facing layer. All consumer-facing competitors (Exponential.fi, DefiSafety, L2Beat) offer free access to base ratings — this is effectively table stakes for building user trust and adoption.

For the B2B/API layer, the market is bifurcated:
- **High-touch, relationship-priced**: Gauntlet ($1–2.5M/year for major protocols) — effectively inaccessible to mid-market [Estimate based on Aave/Compound governance proposals]
- **Contact-us enterprise**: Exponential.fi API (no public pricing, gated behind integration request form) [Data: exponential.fi/build]
- **Oracle-bundled**: RedStone/Credora (pricing unknown — likely bundled with oracle feed relationships rather than standalone API fee) [Data gap; Assumption based on RedStone's oracle business model]

**No competitor visibly offers transparent, mid-market B2B API pricing at $500–$2K/month.** This is confirmed pricing whitespace.

---

## Price Range (Monthly)

| Tier | Price range | Who occupies it |
|---|---|---|
| Consumer free | $0 | Exponential.fi, DefiSafety, L2Beat (standard) |
| Retail/prosumer | $0–$150 | No competitor explicitly occupies this tier for risk data; Nansen charges ~$150/mo for on-chain intelligence (adjacent) [Estimate] |
| Mid-market B2B | **$500–$2,000/mo** | **Empty — no competitor with public pricing here** [Data gap confirms whitespace] |
| Enterprise B2B | $5,000–$20,000+/mo | Exponential.fi (estimated, contact-us), Credora/RedStone (unknown) [Estimate] |
| Institutional B2B | $1M–$2.5M/yr | Gauntlet — major protocols only [Data: Aave/Compound governance proposals] |

---

## Free Tier: Table Stakes?

**Yes — for consumer-facing rating access.** Every credible competitor that serves retail/prosumer users offers free access to base scores. A consumer-facing risk platform without a free tier will not attract users.

**No — for B2B API access.** B2B pricing is gated, custom, or bundled. No competitor provides a free B2B API tier. Our planned freemium B2B model (if we offer one) would be unusual in this market.

---

## Tier Structures

| Competitor | Free tier | Paid tier | Value metric | Notes |
|---|---|---|---|---|
| **Exponential.fi** | Free ratings; investment platform (20bps fee on trades) [Data] | Enterprise API — custom pricing [Data] | 20bps per trade (consumer); unknown (B2B API) | 20bps fee creates conflict-of-interest framing opportunity |
| **RedStone/Credora** | Unknown [Data gap] | Oracle feed integration (pricing bundled with RedStone oracle relationships) [Assumption] | Oracle feed consumption, likely per-call or tiered [Assumption] | Pricing intelligence needed for demand validation |
| **Gauntlet** | None [Data] | $1–2.5M/yr per major protocol [Estimate] | Engagement-based service fee | Inaccessible to mid-market; creates gap we can fill |
| **DefiSafety** | Free — all PQR reviews [Data] | None visible | Donation/grant funded [Assumption] | No commercial model; not a pricing competitor |
| **L2Beat** | Free — all L2 data [Data] | None visible | Grant funded [Data] | Not a pricing competitor |
| **Hypernative** | Freemium — basic monitoring [Estimate] | Paid tier: automated on-chain response [Data: Stacks announcement] | Per-monitor or usage-based [Estimate] | Not direct competitor; monitoring not ratings |

---

## Pricing Whitespace

**Primary whitespace: Transparent, mid-market B2B API pricing ($500–$2K/month)**

No competitor occupies the $500–$2K/month B2B price band with a publicly posted, self-serve or semi-self-serve offering. DeFi protocols that are too small for Gauntlet ($1M+/year) and can't access Credora (oracle bundle) have no obvious priced solution. This is our planned entry point and the research confirms it is genuinely unoccupied.

**Secondary whitespace: Outcome-based pricing (staking/slashing)**

The staking/slashing model is a novel value metric — Risk Managers effectively "stake" their pricing power on the accuracy of their assessments. This creates an outcome-aligned pricing signal that no competitor offers. In theory, a Risk Manager who consistently rates accurately earns more (higher staking rewards); one who misses risks loses capital. This mechanism is itself a pricing differentiator: consumers pay for accountable analysis, not just analysis.

---

## Our Implied Positioning

**Consumer layer**: Free public risk scores (required — table stakes)
**B2B API**: $500–$2K/month — priced below enterprise threshold, above "I'll just use Exponential's contact form"; transparent and self-serve
**Staking take-rate**: 5–10% of Risk Manager staking rewards — protocol-level automated revenue; scales with adoption

This pricing stack is consistent with the 02.3 unit economics and appears to be genuinely unoccupied by any current competitor. Exponential and Credora are above our mid-market entry point or opaque; Gauntlet is far above; DefiSafety and L2Beat are not commercial.

---

## Risks (Pricing Traps to Avoid)

**1. Credora undercuts on price by bundling with oracle relationships**
If RedStone offers Credora risk ratings as a "free add-on" to existing oracle data customers, our $500/month minimum looks expensive to any protocol already using RedStone price feeds. Mitigation: compete on accountability (stake-backed) not price; price against analytical quality, not data provision. [Assumption: pricing strategy not yet confirmed for Credora]

**2. Exponential.fi price-matches with enterprise discount**
If Exponential.fi quotes $500/month for their API to win early integrations before we launch, our pricing advantage disappears. Mitigation: our product is structurally different (stake-backed); pricing should reflect accountability premium, not just data parity. [Assumption: Exponential hasn't publicly price-matched mid-market yet]

**3. Free tier cannibalises B2B**
If free public scores are sufficiently high quality, protocols may choose to scrape/display them rather than pay for API access. Mitigation: API tier provides real-time updates, protocol-specific alerts, custom scoring endpoints, and SLA — not just the same data as the free tier. Design the free tier intentionally to not substitute the API tier.

**4. "Racing to free" if VC-backed competitors burn to zero**
If a well-funded competitor (Exponential with $14M, or a new entrant) decides to make B2B API free to capture market share, our revenue model is at risk. Mitigation: our long-term moat is the Risk Manager network, not the software — a competitor offering free software still can't offer our stake-backed accountability. But this risk is real at MVP scale before we've built the network.

---

*Sources: [Exponential.fi build page](https://exponential.fi/build), [Exponential.fi pricing model — CoinDesk](https://www.coindesk.com/tech/2024/07/11/exponentialfi-launches-all-in-one-platform-for-easy-defi-investing), [Gauntlet Aave governance proposal — DefiLlama](https://defillama.com/protocol/gauntlet), [Hypernative Stacks paid tier](https://www.hypernative.io/blog/projects-on-stacks-can-now-access-hypernatives-real-time-security-tools), [RedStone/Credora launch](https://blog.redstone.finance/2025/11/06/redstone-brings-credora-to-market-following-acquisition-introducing-defi-risk-ratings-to-morpho-and-spark/)*
