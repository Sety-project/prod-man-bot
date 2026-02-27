---
title: Idea Brief
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: UK Premium Bonds style savings account (aave/morpho vaults with prize draw in lieu of interest + treasury management/curation for yield)

**Restated for clarity**: A DeFi savings product where users deposit funds into curated yield-generating vaults (Aave/Morpho), forgo direct interest payments, and instead enter a regular prize draw funded by pooled vault yield — replicating the UK Premium Bonds no-loss lottery mechanic on-chain, with protocol-managed vault curation to optimise and maintain yield.

---

## Initial Framing

### What problem might this solve?
Traditional savings and DeFi yield products are either too low-yield to be motivating (TradFi savings accounts) or too complex and opaque to attract mainstream users (raw DeFi). There is no mainstream-accessible, gamified savings product in crypto — despite the UK Premium Bonds scheme proving that a prize-for-interest mechanic can sustain £122bn+ in deposits. This product fills that gap: a no-loss savings experience where the yield is the prize pool, not the APY.

### Who might this be for?
**Primary**: Crypto-adjacent retail users who understand digital wallets and are comfortable with DeFi-adjacent products, but want something simpler and more compelling than manually managing yield strategies. Maps directly to **Segment 1** (Retail DeFi / Democratised Finance Users) from `company/target-market.md`.

**Secondary hypothesis**: UK or European users already familiar with Premium Bonds who are curious about crypto but haven't found a product that maps to their mental model. This is a "Mode B — mature market, cannibalisation" play targeting a product category (prize savings) where the incumbent (NS&I) hasn't used blockchain/DeFi at all.

### What would success look like?
- **For the user**: Deposit funds, hold principal safely, win prizes periodically — zero complexity, verifiably fair draws.
- **For the company**: Meaningful TVL generating protocol fees from vault management/yield curation spread; a product with a clear DeFi and mainstream-crossover story; demonstrable demand in a well-understood savings category.

### How might it create value?
- For the user: Principal protection + prize upside + simplicity of experience (no need to understand APY, vault selection, or gas)
- For the company: Protocol fee on yield (e.g. 10–20% of generated yield retained before prize pool allocation); strong flywheel — more TVL = bigger prizes = more deposits; reusable vault management infrastructure

---

## Initial Assumptions

1. **Users are willing to forgo guaranteed yield for a chance at prizes** — proven by Premium Bonds' £122bn+ AUM, but needs validating for a crypto-native or crypto-curious audience.
2. **Smart contract prize draws can be made provably fair and trusted** — Chainlink VRF or similar oracle provides verifiable randomness; this is technically well-understood.
3. **Yield from Aave/Morpho at realistic TVL levels generates meaningful prize amounts** — at 4–6% APY on $1M TVL that's $40–60k/year in prizes; at $10M TVL, $400–600k/year. Minimum TVL threshold for meaningful prizes needs modelling.
4. **Prize draw mechanics can be structured to avoid lottery/gambling licensing** — this is the highest-risk assumption; the "no-loss" framing (you always get your principal back) is the key distinguishing factor, but jurisdiction-specific legal analysis is required.
5. **Vault curation can be managed systematically, not through proportional human ops** — algorithmic rebalancing or protocol-level rules can optimise yield without a human ops team that scales with TVL.
6. **We can build a clean enough UX to abstract DeFi complexity from mainstream users** — wallet onboarding, gas abstraction, and deposit UX must be near-zero friction; this is achievable but requires explicit design effort.
7. **The company can acquire users at reasonable CAC** — the novelty of the mechanic and potential PR/content value (first DeFi Premium Bonds equivalent) may lower CAC vs. generic DeFi products.

---

## Open Questions Before Step 2

~~1. **Jurisdiction first?**~~ **Resolved**: Target jurisdictions with a meaningful crypto-native population and limited/manageable regulation. Assume gambling/casino license and legal wrapper are obtainable and in-progress. Jurisdiction selection to be confirmed at Step 2.

~~2. **Is this a lottery product?**~~ **Resolved**: Classified as a savings product (principal always returned). Any vault/pool risk managed via hedging or insurance. Lottery licensing assumed obtainable if required. No-loss framing holds.

~~3. **Minimum viable TVL for meaningful prizes?**~~ **Resolved via modelling** — see modelling section below. Minimum viable TVL for compelling prize experience: **$5M**. Monthly draws confirmed. User "units" = proportional share of TVL at $100/unit. Prize structure: 1-2 outsized prizes + high volume of smaller prizes targeting ~87% P(win ≥1/year).

~~4. **Randomness implementation?**~~ **Resolved**: Chainlink VRF or Pyth Entropy — both are in-scope. Decision deferred to Step 4 (Feasibility Check).

~~5. **Protocol fee model?**~~ **Resolved in principle**: ~5% of yield. Full modelling below; 10% of yield flagged as a stronger commercial option with minimal prize pool impact. Fee decision to be locked at PRD stage.

~~6. **Stable or volatile collateral?**~~ **Resolved**: Stablecoins preferred. The no-loss mechanic is reinforced by stable principal value. Framing confirmed: "small chance of outsized win vs. low-interest alternatives."

**Remaining open**: None.

---

## Prize Pool Modelling

**Assumptions**: 5% gross APY (Aave/Morpho stablecoin vaults), 5% protocol fee on yield, 95% to prize pool, monthly draws, avg deposit $2,000 (20 units), $100 = 1 unit.

### TVL Scenarios

| TVL | ~Users | Monthly prize pool | Annual protocol revenue (5% fee) |
|---|---|---|---|
| $500k | ~250 | $1,979 | $1,250 |
| $1M | ~500 | $3,958 | $2,500 |
| $5M | ~2,500 | $19,792 | $12,500 |
| $10M | ~5,000 | $39,583 | $25,000 |
| $25M | ~12,500 | $98,958 | $62,500 |
| $50M | ~25,000 | $197,917 | $125,000 |

**Minimum viable TVL**: $5M for compelling prize experience (grand prize ~$7.5k). Below this, prizes are too small to drive deposit behaviour.

**Protocol revenue flag**: At 5% of yield, protocol revenue is modest until $25M+ TVL. 10% of yield roughly doubles protocol revenue ($50k/year at $10M TVL) while reducing monthly prize pool by only ~$2k. Recommend deciding between 5% and 10% before PRD.

### Protocol Fee Sensitivity at $10M TVL

| Fee rate | Monthly protocol revenue | Monthly prize pool |
|---|---|---|
| 5% of yield | $2,083 | $39,583 |
| 10% of yield | $4,167 | $37,500 |
| 15% of yield | $6,250 | $35,417 |

### Prize Structure at $10M TVL ($39,583/month, ~5,000 users)

Target: 15% of users win each draw → P(win ≥1 in 12 months) ≈ 87%, P(win ≥2) ≈ 63%.

| Tier | Count | Prize | Subtotal |
|---|---|---|---|
| Grand | 1 | $15,000 | $15,000 |
| Second | 2 | $2,500 | $5,000 |
| Third | 10 | $250 | $2,500 |
| Small | 200 | $50 | $10,000 |
| Micro | 537 | ~$13 | $7,083 |
| **Total** | **750** | | **$39,583** |

**Micro prize UX note** (open for Step 3): ~$13 micro prizes work mathematically but may feel underwhelming. Options: (a) set $25 minimum per prize, reduce winner count; (b) accumulate micro prizes to $25 threshold before payout. Scope decision at user story stage.

---

## Strategic Signals

- **Rough alignment with company vision**: High — democratising financial access, blockchain as genuine infrastructure advantage, real-world asset mechanic (savings) brought on-chain
- **Rough alignment with ICP**: High — Segment 1 (Retail DeFi), with speculative crossover to mainstream savings users
- **New capability required**: Partial — Aave/Morpho integration and EVM smart contracts are in-house; prize draw smart contract logic and vault curation layer are new but buildable in-house; compliance path is unknown
- **Estimated complexity**: High — technically manageable; regulatory/compliance complexity around prize draw mechanics is the dominant risk
- **AI replication test**: Unknown — not assessed at Step 1; flag for Step 2 debate.
- **Embedded knowledge signal**: Unknown — not assessed at Step 1; flag for Step 2 debate.
- **18-month durability**: Unknown — not assessed at Step 1; flag for Step 2 debate.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly.

---

## Step 1 Debate

> **Participating personas**: CPO, PM\
> **Note**: Devil's Advocate is not active at Step 1. Regulatory risk will be surfaced at Step 2.

---

### CPO Perspective

This idea maps cleanly onto a proven consumer psychology — Premium Bonds have been absorbing UK savings for decades precisely because the prize mechanic makes saving feel engaging. The DeFi equivalent doesn't exist in a form that mainstream users can access. That's a real gap.

The strategic fit is strong: we have in-house DeFi expertise, Aave/Morpho integration is within our capability, and the yield-curation layer is a defensible product decision (not just a smart contract wrapper). The protocol fee structure means revenue is live from day one of TVL generation — there's no "monetise later" problem here.

The risk I'd flag at this stage is positioning: this needs to be a *product*, not a DeFi protocol. The UX must abstract wallet and vault complexity entirely. If the onboarding requires a user to understand what Morpho is, we've failed. The GTM story is "digital Premium Bonds" — that's the hook for both crypto-curious and TradFi-adjacent users.

One genuine concern: prize-linked savings accounts have been attempted in the US (SaveUp, PrizePool) with limited traction. We need to understand *why* those failed before assuming this succeeds. Was it regulatory friction, CAC, prize pool size, or product execution?

**Verdict**: Conditional support — proceed to problem statement, but Step 2 must address the PLSA precedent analysis and jurisdiction selection before the idea is validated.

---

### PM Perspective

The requirements shape is clear at this stage: principal safety, prize pool mechanics, transparent draw, clean deposit/withdrawal UX, and a vault curation layer. These are all definable. What's *not* defined yet — and must be before Step 3 — is the target user with enough specificity. "Crypto-adjacent retail users" is too broad for user story mapping.

The compliance question isn't a nice-to-have — Prize-Linked Savings Accounts have a specific regulatory category in several jurisdictions. In the UK, NS&I (National Savings & Investments) operates under a specific Crown guarantee structure. A DeFi equivalent needs either regulatory exemption, registration as a lottery/prize scheme, or a structure that avoids those classifications entirely (e.g., framing yield curation as the product, with prize draws as a discretionary feature). This *must* be answered before user stories are written, because it directly determines what the product can promise users.

On scope: the vault curation/"treasury management" angle is potentially a separate product surface (B2B yield curation) that's being bundled in here. At POC, this should be locked to the simplest possible implementation — curate one or two vaults manually or algorithmically, don't build a full treasury management system in 3 months.

**Verdict**: Conditional support — proceed, but Step 2 must pin down: (1) target jurisdiction and compliance pathway, (2) specific user ICP beyond "crypto-adjacent retail," (3) confirmation that vault curation is in-scope or deferred to v2.

---

### Tensions

1. **CPO wants a mainstream-accessible product; PM flags that the compliance path could restrict what the product can promise users.** If prize draws require licensing, the product's headline value prop becomes regulated — and that changes the UX, the marketing, and potentially the MVP timeline.
2. **Vault curation is mentioned in the idea but its scope is unclear.** CPO sees it as a defensibility layer; PM flags it as a potential scope trap that could derail the 3-month build clock.

---

### Synthesis

This is a well-formed idea with strong strategic fit and a proven consumer analogy. The core mechanic (yield → prize pool → no-loss draw) is technically feasible with in-house capabilities. The primary risk is regulatory — Prize-Linked Savings Accounts occupy a specific and jurisdiction-dependent legal category, and this must be resolved before scope is committed.

Step 2 must produce: (a) a jurisdiction decision, (b) a preliminary compliance pathway, (c) a specific ICP, and (d) a scoped answer on whether vault curation is core or v2. The Devil's Advocate will take the floor first at Step 2.

---

### Gate: Proceed?

**Conditional** — proceed to Step 2 (Problem Statement) with the following required inputs:
1. Jurisdiction selection (which market first?)
2. Compliance/regulatory classification research on PLSAs in that jurisdiction
3. ICP sharpening (who exactly is the target user?)
4. Vault curation scope decision (POC vs. v2)

---

_Project slug_: `defi-prize-savings`
_Created_: 2026-02-14
