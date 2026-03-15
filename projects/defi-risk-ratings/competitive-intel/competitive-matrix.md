---
title: "Competitive Matrix — DeFi Risk Ratings"
project: defi-risk-ratings
generated: 2026-03-11
updated: 2026-03-15
pipeline_step: competitive-research
---

# Competitive Matrix — DeFi Risk Ratings

> All claims tagged [Data] / [Estimate] / [Assumption]\
> "Us" column reflects planned POC capabilities\
> **Updated 2026-03-15**: Added Sherlock Protocol, Nexus Mutual, ShredPay. Corrected "skin in the game" row — prior version incorrectly showed "No" for all competitors.

| Feature / Capability | **Us (planned)** | **Sherlock** | **Nexus Mutual** | Exponential.fi | RedStone/Credora | ShredPay | Gauntlet | DefiSafety | Audit Firms |
|---|---|---|---|---|---|---|---|---|---|
| **Protocol-level risk ratings (generalised)** | Planned | **No** — smart contract exploit coverage only [Data] | **No** — insurance coverage, not ratings [Data] | Yes — A–F letter grades [Data] | Yes — Morpho Vault ratings [Data] | Yes — algorithmic risk scores [Data: Chainwire Mar 2026] | Yes — via simulations (B2B only) [Data] | Yes — PQR score 0–100% [Data] | Yes — one-off audit report [Data] |
| **Ongoing / live ratings** | Planned | Yes — continuous coverage post-audit [Data] | Yes — continuous coverage pools [Data] | Yes — continuous [Data] | Yes — mostly automated [Data] | Yes — continuous [Data] | Yes — ongoing parameter advice [Data] | No — point-in-time reviews [Data] | No — point-in-time [Data] |
| **Rater/staker has financial skin in the game (staking/slashing)** | **Yes — core wedge** | **Yes** — USDC staker pool slashed up to 50% on valid exploit claims [Data: docs.sherlock.xyz] | **Yes** — NXM stakers slashed when exploit claims paid [Data: docs.nexusmutual.io] | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] | **No** [Data] |
| **Consumer-readable risk score / grade** | **Yes — core product** | **No** — binary coverage (covered/not covered) [Data] | **No** — coverage capacity is implicit signal, not legible score [Data] | Yes — A–F grades [Data] | Partial — Morpho integration only [Data] | Yes — numerical score [Data] | No — B2B only [Data] | Yes — 0–100% PQR [Data] | No |
| **B2B API / embeddable integration** | Planned ($500–$2K/mo) | No — audit/coverage product, not API [Data] | No — insurance product [Data] | Yes — enterprise API (custom pricing) [Data] | Yes — via RedStone oracle feeds [Data] | Unknown [Data gap] | Yes — but $1M+/yr minimum [Estimate] | No [Data] | No — custom project basis |
| **Crowd-sourced / multi-analyst** | Yes — Risk Managers | Partial — Watsons are auditors; USDC stakers are separate [Data] | Partial — any NXM holder can stake; not curated [Data] | No — centralised team [Data] | Partial — committee consensus [Data] | No — algorithm only [Data] | No — internal team [Data] | No — internal team [Data] | No — internal team [Data] |
| **Curated, credentialed analyst layer** | **Yes — gated cohort** | Partial — Watsons vetted for audit contests [Data] | **No** — open staking [Data] | No [Data] | Yes — committee model [Data] | No — algorithm only [Data] | No [Data] | No [Data] | Yes — firm employees [Data] |
| **Multi-dimensional risk coverage** (code + economic + governance + token) | Planned | **No** — smart contract code only [Data] | **No** — exploit/hack coverage only [Data] | Yes — multi-factor [Data] | Partial — market + collateral risk [Data] | Unknown — scope TBC [Data gap] | Yes — governance + economic [Data] | Partial — code quality proxy [Data] | No — code only [Data] |
| **Free public scores** | Planned (consumer tier) | No — paid coverage product [Data] | Partial — coverage data public [Data] | Yes — free for retail users [Data] | Not confirmed [Data gap] | Unknown [Data gap] | No — B2B only [Data] | Yes — free PQR reviews [Data] | No — paid access |
| **Retail consumer UX / dashboard** | Planned | No [Data] | Partial — coverage UI, not ratings UI [Data] | Yes — full investment platform [Data] | Morpho integration only [Data] | Yes — consumer-facing [Data] | No [Data] | Yes — basic web UI [Data] | No |
| **Track record / reputation data** | Planned (core moat) | Partial — Watson leaderboard [Estimate] | No [Data] | No [Data] | Partial — aggregated committee inputs [Estimate] | No [Data] | No [Data] | No [Data] | No |
| **Transparent methodology** | Planned | Yes — public contest rules [Data] | Yes — claims assessment process public [Data] | Partial — whitepaper published [Data] | Partial — methodology doc published [Data] | Unknown [Data gap] | Partial — governance proposals [Data] | Yes — fully public process [Data] | Partial — varies by firm |
| **Chain coverage** | EVM L2 (POC) | EVM-first [Data] | Multi-chain [Data] | 30+ chains [Data] | Morpho-first (EVM) [Data] | Unknown [Data gap] | Multi-chain [Data] | Multi-chain [Estimate] | EVM-first [Data] |

---

## Gaps — Where No Competitor Excels

**1. ~~Financial accountability for risk raters (the stake-backed gap)~~** — CORRECTED (2026-03-15)
Sherlock Protocol and Nexus Mutual both deploy staking/slashing mechanics. The original gap claim was based on incomplete research. **The true unclaimed gap is more specific**: no competitor combines (a) staking/slashing accountability + (b) generalised multi-dimensional risk ratings + (c) consumer-readable scores + (d) B2B API integration. Sherlock has (a) but not (b), (c), or (d). Nexus Mutual has (a) but not (b), (c), or (d). Credora has (b) and (d) but not (a) or (c). No competitor has all four.

**2. Generalised, multi-dimensional risk ratings with staked accountability**
Sherlock covers smart contract code exploits only (binary). Nexus Mutual covers exploits/hacks only. No competitor rates across the full risk spectrum — smart contract + economic + governance + token risk — backed by analyst staking. This remains unclaimed. [Data: based on published scope of all competitors]

**3. Transparent, crowd-sourced track record data**
No competitor maintains a publicly queryable dataset mapping analyst → protocol → stake → rating → outcome history. Sherlock has a Watson leaderboard but it tracks audit performance, not rating accuracy over time. Credora aggregates committee input without individual accountability. [Assumption: based on available methodology documentation; not confirmed by direct platform access]

**4. Protocol risk ratings at $500–$2K/month B2B pricing**
Gauntlet's minimum viable relationship is $1M+/year for major protocols. Exponential gates API pricing behind a contact form (presumed enterprise-tier). Credora's pricing is unknown. ShredPay's pricing is unknown. No competitor visibly offers transparent, mid-market B2B API access for risk data at $500–$2K/month. [Data: Gauntlet from governance proposals; Exponential from build page]

---

## Table Stakes — Must-Have, Not Differentiating

- Protocol coverage of major DeFi protocols (Aave, Compound, Uniswap, Morpho) — every credible player covers these
- Smart contract audit history as an input factor
- Some form of risk score or grade output
- Web-accessible UI for retail users

---

## Our Differentiation — Test Against Wedge

**Original wedge claim**: "Only platform where raters lose money if wrong."

**Matrix validation (updated 2026-03-15): INCORRECT as originally stated.** Sherlock and Nexus Mutual both use staking/slashing. See competitors-report.md for full correction.

**Corrected wedge claim**: "Only platform that combines staked analyst accountability with generalised, multi-dimensional, consumer-readable risk ratings and a B2B API."

**Why this differentiation holds:**
- Sherlock + Nexus Mutual prove the market wants accountability, but neither is a ratings product — they're insurance/coverage products. Our differentiator against them is product form, not just mechanism.
- Credora + Exponential + ShredPay are ratings products but lack financial accountability. Our differentiator against them is mechanism.
- No competitor is attacking all four dimensions simultaneously: staking + multi-dimensional + consumer-readable + B2B API.

**Key tensions (updated):**
1. Credora's oracle-integrated distribution (RedStone feeds → Morpho) gives them a distribution moat that is distinct from our wedge. We may win on accountability but lose on distribution if we don't secure integrations faster.
2. Sherlock's existing Watson community represents a pool of potential Risk Managers — but they're already in a competing ecosystem. Supply-side recruitment needs to offer a clear reason to participate in both or switch.
3. ShredPay (March 2026) is the newest direct competitor for consumer-facing algorithmic scores. They have former OKX exec credibility. We need to establish staked accountability as a meaningful differentiator vs. pure algorithms before ShredPay achieves distribution.

---

*Sources: [Exponential.fi build page](https://exponential.fi/build), [RedStone Credora methodology](https://blog.redstone.finance/2025/11/06/redstone-brings-credora-to-market-following-acquisition-introducing-defi-risk-ratings-to-morpho-and-spark/), [DefiSafety review process](https://defisafety.com/our_review), [L2Beat methodology](https://nic619.substack.com/p/understanding-l2beat-1-introduction), [Gauntlet Applied Research 2025 Recap](https://www.gauntlet.xyz/resources/gauntlet-applied-research-2025-recap-leading-growth-optimization-and-risk-management-in-defi)*
