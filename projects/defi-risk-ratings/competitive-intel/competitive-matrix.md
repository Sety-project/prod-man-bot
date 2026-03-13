---
title: "Competitive Matrix — DeFi Risk Ratings"
project: defi-risk-ratings
generated: 2026-03-11
pipeline_step: competitive-research
---

# Competitive Matrix — DeFi Risk Ratings

> All claims tagged [Data] / [Estimate] / [Assumption]\
> "Us" column reflects planned POC capabilities

| Feature / Capability | **Us (planned)** | Exponential.fi | RedStone/Credora | Gauntlet | DefiSafety | L2Beat | Audit Firms |
|---|---|---|---|---|---|---|---|
| **Protocol-level risk ratings** | Planned | Yes — A–F letter grades [Data] | Yes — Morpho Vault ratings [Data] | Yes — via simulations (B2B only) [Data] | Yes — PQR score 0–100% [Data] | No — L2 only [Data] | Yes — one-off audit report [Data] |
| **Ongoing / live ratings** | Planned | Yes — continuous [Data] | Yes — mostly automated [Data] | Yes — ongoing parameter advice [Data] | No — point-in-time reviews [Data] | Yes — continuous [Data] | No — point-in-time [Data] |
| **Rater has financial skin in the game (staking/slashing)** | **Yes — core wedge** | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] |
| **Crowd-sourced / multi-analyst** | Yes — Risk Managers | No — centralised team [Data] | Partial — committee consensus [Data] | No — internal team [Data] | No — internal team [Data] | No — internal team [Data] | No — internal team [Data] |
| **B2B API / integration** | Planned ($500–$2K/mo) | Yes — enterprise API (custom pricing) [Data] | Yes — via RedStone oracle feeds [Data] | Yes — but $1M+/yr minimum [Estimate] | No [Data] | No [Data] | No — custom project basis |
| **Free public scores** | Planned (consumer tier) | Yes — free for retail users [Data] | Not confirmed [Data gap] | No — B2B only [Data] | Yes — free PQR reviews [Data] | Yes — free [Data] | No — paid access |
| **Retail consumer UX / dashboard** | Planned | Yes — full investment platform [Data] | Morpho integration only [Data] | No [Data] | Yes — basic web UI [Data] | Yes — web UI [Data] | No |
| **Smart contract exploit focus** | Yes (POC scope) | Partial — one factor among many [Data] | Yes — collateral and market risk [Data] | Yes — simulation-based [Data] | Yes — code quality proxy [Data] | No — L2 security only [Data] | Yes — primary focus [Data] |
| **Economic / financial risk** | Planned (v2) | Yes — yield sustainability [Data] | Yes — liquidity, volatility [Data] | Yes — primary focus [Data] | No [Data] | No [Data] | No |
| **Oracle / price manipulation risk** | Planned (v2) | Partial [Assumption] | Yes — oracle pricing is their core [Data] | Yes [Data] | No [Data] | No [Data] | No |
| **Governance risk** | No (v2) | Partial [Assumption] | No [Data gap] | Yes — governance parameters [Data] | No [Data] | No [Data] | No |
| **Token/asset risk** | No (out of POC scope) | Yes — asset ratings [Data] | Partial — collateral analysis [Data] | Partial [Data] | No [Data] | No [Data] | No |
| **Track record / reputation data** | Planned (core moat) | No [Data] | Partial — aggregated committee inputs [Estimate] | No [Data] | No [Data] | No [Data] | No |
| **Transparent methodology** | Planned | Partial — whitepaper published [Data] | Partial — methodology doc published [Data] | Partial — governance proposals [Data] | Yes — fully public process [Data] | Yes — open methodology [Data] | Partial — varies by firm |
| **Chain coverage** | EVM L2 (POC) | 30+ chains [Data] | Morpho-first (EVM) [Data] | Multi-chain [Data] | Multi-chain [Estimate] | Ethereum L2s only [Data] | EVM-first [Data] |

---

## Gaps — Where No Competitor Excels

**1. Financial accountability for risk raters (the stake-backed gap)**
Every competitor rates protocols with zero financial skin in the game. Credora uses committee consensus, which is an improvement over a single centralised team, but no rater loses capital if a rated protocol is exploited. This is an unclaimed gap. [Data]

**2. Transparent, crowd-sourced track record data**
No competitor maintains a publicly queryable dataset mapping analyst → protocol → rating → outcome. Exponential and Gauntlet publish aggregate results but not individual analyst track records. Credora aggregates committee input but does not publish individual reviewer accountability. [Assumption: based on available methodology documentation; not confirmed by direct platform access]

**3. Protocol risk ratings at $500–$2K/month B2B pricing**
Gauntlet's minimum viable relationship is $1M+/year for major protocols. Exponential gates API pricing behind a contact form (presumed enterprise-tier). Credora's pricing is unknown. No competitor visibly offers transparent, mid-market B2B API access for risk data at $500–$2K/month. [Data: Gauntlet from governance proposals; Exponential from build page]

---

## Table Stakes — Must-Have, Not Differentiating

- Protocol coverage of major DeFi protocols (Aave, Compound, Uniswap, Morpho) — every credible player covers these
- Smart contract audit history as an input factor
- Some form of risk score or grade output
- Web-accessible UI for retail users

---

## Our Differentiation — Test Against Wedge

**Wedge claim**: "Only platform where raters lose money if wrong."

**Matrix validation**: Confirmed. No competitor in the matrix uses staking/slashing. The closest is Credora's committee consensus, which is multi-analyst but not financially accountable. The differentiation is structural, not feature-based — it cannot be replicated by adding a feature, only by redesigning the core mechanism.

**Key tension**: Credora's oracle-integrated distribution (RedStone feeds → Morpho) gives them a distribution moat that is distinct from our wedge. We may win on accountability but lose on distribution if we don't secure integrations faster. Our B2B POC milestone (5 integrations) must include at least 1–2 Morpho-ecosystem protocols to test whether the accountability wedge beats Credora's distribution advantage.

---

*Sources: [Exponential.fi build page](https://exponential.fi/build), [RedStone Credora methodology](https://blog.redstone.finance/2025/11/06/redstone-brings-credora-to-market-following-acquisition-introducing-defi-risk-ratings-to-morpho-and-spark/), [DefiSafety review process](https://defisafety.com/our_review), [L2Beat methodology](https://nic619.substack.com/p/understanding-l2beat-1-introduction), [Gauntlet Applied Research 2025 Recap](https://www.gauntlet.xyz/resources/gauntlet-applied-research-2025-recap-leading-growth-optimization-and-risk-management-in-defi)*
