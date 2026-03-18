---
title: "Pricing Landscape — Inline Compliance Checker"
project: inline-compliance-checker
generated: 2026-03-18
pipeline_step: competitive-research
---

# Pricing Landscape — Inline Compliance Checker

> Tags: [Data] = directly sourced | [Estimate] = derived by proxy | [Assumption] = no data, acknowledged gap

---

## Dominant Value Metric

**Per-seat (SMB tools) / Enterprise custom (compliance-grade tools)** — the market is bifurcated.

The SMB writing assistant tier (Grammarly, Writer.com) prices per seat because the product is used by individual writers. The compliance-grade tier (Hadrius, Norm AI, Smarsh, Sedric, Red Marker) prices by custom enterprise contract because the product is sold to compliance teams who cannot budget by seat count. This bifurcation is itself the pricing gap we can exploit: **per-org tiered pricing sits between the two tiers and is currently unoccupied by any compliance-grade product.** [Estimate — no per-org tiered pricing found in any compliance tool]

---

## Price Range (Monthly)

| Tier | Price range | What you get |
|---|---|---|
| **SMB writing assistants** | $12–29/user/month | Grammar, tone, brand style rules. No regulatory compliance. |
| **Compliance-grade SMB (gap — unoccupied)** | **$199–499/org/month** | **Target position for us** |
| **Compliance OS platforms** | Custom, typically $50K–$500K+/year | Enterprise regulatory compliance workflows |
| **Communications archive** | $500/month entry to $400K/year | Post-hoc surveillance, archiving, e-discovery |

[Data for SMB tier: Grammarly Business ~$15–18/user/month annual; Writer.com Starter $29/user/month annual]
[Data for archive tier: Smarsh $75/month entry, enterprise up to $500K+/year; Global Relay ~$86K/year average]
[Data for compliance OS: Hadrius, Sedric, Red Marker — custom enterprise pricing, no published tiers]

---

## Free Tier: Table Stakes?

**No — not in the compliance space.** [Data]

- Grammarly has a free tier (grammar only) — but Grammarly is not a compliance product
- No compliance-grade tool (Hadrius, Norm AI, Sedric, Red Marker) offers a free tier
- A free trial (14 days) is standard for SMB SaaS tools [Data — Writer.com 14-day trial]

**Implication for us**: A free trial is appropriate. A permanent free tier is not market-standard in the compliance category and would likely undermine perceived compliance credibility. We should not offer free tier; 14-day trial is the market norm.

---

## Tier Structures

| Competitor | Tier 1 | Tier 2 | Tier 3 | Value metric | Annual discount |
|---|---|---|---|---|---|
| **Grammarly Business** | Free (grammar only) | Business ~$15–18/user/month | Enterprise (custom) | Per seat | ~40% [Estimate] |
| **Writer.com** | Starter $29/user/month annual | Enterprise (custom) | — | Per seat | ~26% [Data] |
| **Hadrius** | Custom only | — | — | Enterprise custom | Unknown [Data gap] |
| **Red Oak** | Volume-based per submission | — | — | Per submission (monthly contracts) | Unknown [Data gap] |
| **Warrant** | Custom only | — | — | Enterprise custom | Unknown [Data gap] |
| **Norm AI** | Custom only | — | — | Enterprise custom | Unknown [Data gap] |
| **Smarsh** | Professional (custom) | Enterprise (custom) | — | Modular per user/channel | Unknown [Data gap] |
| **Global Relay** | Archive entry ~$500–1,000/month | Enterprise ~$86K/year avg | — | Per user/channel custom | Unknown [Data gap] |
| **Sedric** | Custom only | — | — | Enterprise custom | Unknown [Data gap] |

**Our proposed structure** (from 02.3, for validation):

| Tier | Price | Seats | Rationale |
|---|---|---|---|
| Starter | $199/month | Up to 10 seats | Beachhead crypto SMBs (50–150 employees, 4–8 compliance-relevant writers) |
| Growth | $399/month | Up to 25 seats | Mid-range targets (200–500 employees, 10–20 writers) |
| Scale | $799/month | Unlimited | Larger crypto orgs; enterprise lite |

---

## Pricing Whitespace

**Gap 1: Per-org compliance-grade SaaS below $500/month**
Every compliance-grade tool (Hadrius, Red Oak, Warrant, Norm AI, Sedric, Red Marker, Smarsh) requires enterprise procurement and custom contracts — Red Oak uses volume-based per-submission pricing, not a flat monthly subscription. No compliance tool is available on a self-serve monthly subscription under $500/month. This is the primary pricing whitespace. [Data]

**Gap 2: Transparent published pricing for compliance tools**
Grammarly and Writer.com publish pricing openly. Every compliance-grade tool hides pricing behind a sales conversation. Publishing pricing is a differentiation signal in the compliance market — it signals SMB-accessibility and self-serve confidence. [Data]

**Gap 3: Per-org (not per-seat) for compliance tools**
Per-seat pricing penalises small teams (4-person comms team = $60–120/month at Grammarly rates, which is low but positions us as a writing assistant, not compliance infrastructure). Per-org pricing creates a floor that is better suited to the buyer's budget frame (compliance software is a line-item cost, not a per-person cost). [Estimate based on 02.3 seat count analysis]

---

## Switching Cost Analysis

| Competitor | Technical switching cost | Contractual switching cost | Data portability |
|---|---|---|---|
| **Grammarly** | Low — Chrome extension uninstall | None at SMB tier | Not applicable (no data to export) |
| **Writer.com** | Medium — Knowledge Graph rules require re-entry | Standard SaaS | Rules can be re-entered; no audit trail |
| **Hadrius** | Medium-High — compliance workflow integrations | Enterprise contract typical | Unknown — no published data export info [Data gap] |
| **Norm AI** | High — policy-to-agent conversion embedded in M365 workflows | Enterprise contract | Unknown [Data gap] |
| **Smarsh / Global Relay** | Very High — regulatory archive records, multi-year contracts | Multi-year enterprise contracts typical | Archive records not portable; regulatory retention obligations lock-in |

**Our switching cost trajectory**: Low at launch (Chrome extension, configurable rules). Grows with every quarter of audit trail history. The audit trail is the switching cost compound — a compliance head with 12 months of timestamped check records cannot easily migrate to another tool without losing that defensible history.

---

## Our Implied Positioning

**Position**: Compliance-grade tool at SMB-accessible price. Priced above writing assistants (Grammarly $15–18/user/month) to signal that this is compliance infrastructure, not a grammar tool. Priced dramatically below the compliance platform market ($50K–$500K+/year) to make enterprise procurement unnecessary.

**Pricing analogy**: Akin to how Stripe positioned payments — professional-grade infrastructure, self-serve access, published pricing, no sales cycle required for smaller customers. We are doing the same for compliance review.

**Price sensitivity risk**: At $199/month per-org for a 4-person beachhead team, we are charging ~$50/user/month — above Grammarly Business but well within compliance software norms. The risk is if buyers compare us to Grammarly ($15–18/seat) rather than to Hadrius/Norm AI (enterprise custom). Messaging must establish the compliance infrastructure category, not the writing assistant category.

---

## Risks (Pricing Traps to Avoid)

1. **Don't price like a writing assistant** — $15–18/user/month positions us alongside Grammarly and invites feature comparisons that we lose on breadth. The buyer must understand this is compliance infrastructure.

2. **Don't offer a free tier** — compliance buyers do not trust free tools with regulated communications. A free tier signals low stakes; our product is for high-stakes regulatory content.

3. **Don't hide pricing** — publishing $199/month signals self-serve confidence and differentiates from every compliance tool on the market. It is also the correct GTM motion for crypto SMBs who will not engage in a sales cycle for a sub-$500/month tool.

4. **Beware of per-seat erosion** — per-seat pricing at small crypto firms (<10 seats) generates marginal revenue ($100–200/month) that does not justify the support cost. The floor pricing of $199/org is correct. Resist pressure to offer per-seat pricing below the floor.

5. **Annual discount as a commitment signal** — 20–30% annual discount creates a meaningful incentive for compliance heads to commit, and creates the forward audit trail that locks in switching costs. Structure the annual plan to start from Day 1.
