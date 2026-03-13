---
title: Idea Brief
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: Most DeFi users don't have the skills to assess underlying risk (tech/financial) for protocols/tokens and have to rely on audit companies that don't have skin in the game. Solution: On-chain collaborative risk rating platform where "Risk-Managers" can score protocols/tokens, receive staking rewards and get slashed in case of a risk event materialises.

**Restated for clarity**: DeFi participants currently lack reliable, incentive-aligned risk assessment for the protocols and tokens they interact with. Existing audit firms provide one-off reports with no ongoing accountability — they are paid regardless of outcome. This idea proposes a protocol where independent analysts ("Risk Managers") stake capital behind their risk ratings of DeFi protocols and tokens. Accurate ratings earn staking rewards; ratings that fail to flag materialised risks result in slashing of staked capital. Consumers of these ratings can use them to make informed allocation decisions.

---

## Initial Framing

### What problem might this solve?

DeFi users regularly lose funds due to protocol exploits, rug pulls, and poorly understood financial risks. The existing risk-information ecosystem — audit firms, Twitter influencers, anonymous ratings — is either expensive and gate-kept, or unaccountable. There is no mechanism that aligns the risk assessor's financial incentives with the accuracy of their assessment over time.

### Who might this be for?

**Primary segment**: Segment 2 — Crypto-Native / Web3 Power Users. These are active DeFi participants who manage wallets, deploy capital across protocols, and need reliable risk signals to inform allocation decisions. They understand on-chain mechanics and would consume risk scores natively within their workflow.

**Secondary segment**: Segment 6 — B2B Protocol / Ecosystem Partners. DeFi protocols themselves may want to be rated (credibility signal) or may integrate risk scores into their own UIs to build user trust.

**New participant type**: "Risk Managers" — DeFi-literate analysts (independent researchers, former auditors, quant analysts) who want to monetise their risk assessment skills with skin in the game.

### What would success look like?

- **For users**: A DeFi participant can check a protocol's crowd-sourced, stake-backed risk score before deploying capital — and trust it more than a static audit report because the raters have money on the line.
- **For the company**: A self-sustaining protocol generating transaction/fee revenue from risk score consumption, with a growing pool of staked capital as a credibility flywheel.

### How might it create value?

- For the user: Reduced exposure to protocol exploits and financial loss; better-informed capital allocation decisions without needing personal expertise in smart contract security or DeFi tokenomics.
- For the company: Protocol-level fee revenue (rating access fees, staking protocol fees, integration licensing); potential to become critical infrastructure in the DeFi risk stack — a defensible position if network effects take hold.

---

## Product Shape Disambiguation

> Added during revalidation 2026-02-25 — backfill from updated `templates/01-idea-brief.md`.

**The underlying problem** (no product type, no solution):
> DeFi participants deploying capital across protocols have no reliable, ongoing source of risk assessment for those protocols — and no way to evaluate who to trust for that assessment. Losses from exploits, rug pulls, and financially unsound protocols are frequent and material, but the information needed to avoid them is either gate-kept, unaccountable, or both.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| On-chain staking/slashing marketplace (the implied one) | Analysts stake capital behind ratings; correct ratings earn rewards, missed risks trigger slashing | The core value is accountability — users need to trust that the rater has something to lose | — (chosen) |
| Subscription intelligence platform | Centralised research team publishes ratings; users pay subscription for access | Quality of analysis is the value driver, not accountability of analyst | Reproduces the exact incentive misalignment we're trying to fix — analysts are paid regardless of outcome |
| Smart contract insurance | Users pay premiums; insurer pays out on covered exploit losses | Users want financial protection against loss, not better information | Different product category — solves downstream consequence (loss) rather than upstream problem (bad information) |

**Shape relationship**: Independent
> Three distinct alternative product types — each has standalone value and could be a separate project. Picking one doesn't require the others to exist. Deprioritised shapes are parked, not dependencies. No cold start or bootstrap constraint between them.

**Shape chosen for this pipeline run**: On-chain staking/slashing marketplace. Only this shape creates structural incentive alignment — the mechanism requires the rater to have financial skin in the game, which is impossible to replicate off-chain or in a subscription model.

**Analogy check**: No explicit product analogy used in the 1-liner. The mechanism draws parallels to Ethereum PoS slashing and prediction markets — these are useful technical precedents, not misleading analogies. The risk analogy to watch: "like Certik but with skin in the game." This misleads by anchoring to audits (one-off, protocol-facing, paid by the auditee) rather than ongoing, user-facing, crowd-sourced risk intelligence. Avoid in marketing and positioning.

---

## Initial Assumptions

List the key assumptions embedded in this idea (do not validate them yet — that's Step 2):

1. **DeFi users experience meaningful losses from poor risk assessment frequently enough to pay for better information.** The problem must be acute, not theoretical.
2. **Qualified "Risk Managers" exist in sufficient numbers and would participate in a stake-to-rate model.** The supply side of the marketplace must be viable.
3. **A staking/slashing mechanism can be designed that correctly identifies "risk events" and attributes them fairly.** Defining what constitutes a slashable event is non-trivial — smart contract exploits are clear, but what about governance attacks, depeg events, or slow-motion yield decay?
4. **Users will trust crowd-sourced, incentive-aligned ratings over established audit brands.** Brand trust in existing auditors (Certik, Trail of Bits, OpenZeppelin) is real, even if their accountability is weak.
5. **The protocol can generate sufficient fee revenue at MVP scale to meet the revenue-at-launch constraint.** Chicken-and-egg: ratings need consumers, consumers need ratings to exist.
6. **This can be built within 3 months by a lean team with existing in-house expertise.** Core smart contract work (staking, slashing, scoring) plus a frontend to consume/display scores.
7. **Regulatory exposure is manageable.** Risk ratings for financial products could attract regulatory attention depending on jurisdiction — e.g., credit rating agency regulations, investment advice classifications.

---

## Open Questions Before Step 2

1. **Slashing oracle design**: How is a "risk event" objectively determined on-chain? Who or what triggers the slashing? This is architecturally critical and could be a feasibility blocker.
2. **Regulatory classification**: Could this be classified as a credit rating agency, investment advisory service, or financial product in any target jurisdiction? Needs compliance resource input.
3. **Revenue model specifics**: Is the primary revenue from rating consumers (access fees), from the staking protocol itself (fee on rewards/slashing), or from B2B integrations (API licensing)?
4. **Competitive landscape**: What exists today? (DefiSafety, Exponential, Gauntlet, Credmark, L2Beat risk assessments, Chainlink oracle reputation.) How differentiated is the skin-in-the-game angle?
5. **Cold start**: How do you bootstrap both sides — Risk Managers and rating consumers — simultaneously?
6. **Scope of ratings**: Protocol-level only? Token-level? Yield strategy-level? Scoping this affects complexity dramatically.

---

## Strategic Signals

- **Rough alignment with company vision**: High — sits squarely in DeFi/capital markets, uses blockchain for genuine advantage (on-chain staking/slashing creates accountability that can't exist off-chain), targets crypto-native users the company already understands.
- **Rough alignment with ICP**: High — directly serves Segment 2 (Crypto-Native Power Users) and potentially Segment 6 (Protocol Partners). Both are known segments.
- **New capability required**: No — smart contract development (Solidity/EVM), full-stack web, and DeFi domain expertise are all deep in-house capabilities per the expertise table.
- **Estimated complexity**: High — the slashing oracle design, fair scoring mechanics, and two-sided marketplace dynamics add significant design and technical complexity beyond a typical DeFi protocol.
- **AI replication test**: No — a dev with agentic tooling can build the staking/slashing code in a weekend. But the code is not the product. The product is the network of Risk Managers with staked capital and track records. That requires months of accumulation, not a weekend build.
- **Embedded knowledge signal**: Knowledge — the value accumulates in Risk Manager reputation data (who has accurate track records, with how much stake, over what history), aggregate staked capital (credibility flywheel), and network effects of a two-sided marketplace. The UI, staking form, and scoring display are commodity components.
- **18-month durability**: Uncertain — AI is improving at smart contract vulnerability detection. If AI produces broadly accessible, free analysis that users trust, demand for human risk assessors could compress. However, the product's core moat is financial accountability (staking/slashing), not analytical quality. An AI cannot stake capital and cannot be slashed. The mechanism is AI-resistant in a way most information products are not. Risk vector is stated explicitly: moat holds as long as users value financial accountability over analytical quality alone.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly. AI replication test: No. Embedded knowledge: Yes. 18-month durability: Uncertain (named risk vector above).

---

_Project slug_: `defi-risk-ratings`
_Created_: 2026-02-16
