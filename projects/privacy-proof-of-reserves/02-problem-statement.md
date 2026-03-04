---
title: Problem Statement — Privacy Proof of Reserves
---

# Problem Statement

> **Pipeline**: Step 2 of 9\
> **Purpose**: Define the problem precisely and validate it's worth solving.\
> **Debate required**: Devil's Advocate (first), CPO, PM, UX, Tech Lead (invited — Step 1 condition), DeFi Expert (ad-hoc), Compliance (ad-hoc — called by DA)

---

## The Problem

**Problem statement** (one sentence, precise):
> On-chain DeFi vault managers cannot credibly demonstrate reserve sufficiency to depositors and institutional counterparties in real time without exposing sensitive position data to competitors — leaving a persistent trust gap that drives TVL volatility during market stress events and creates a material barrier to institutional capital allocation.

**Affected user**:
The protocol founder, technical lead, or treasury manager of a yield aggregator or protocol-managed reserve vault operating on EVM chains. Manages $1M–$500M TVL across one or more on-chain vault contracts. Technically sophisticated (Solidity-literate, DeFi-native) but not a ZK cryptographer. Has existing depositors who require ongoing trust signals; is actively seeking to attract institutional allocators (hedge funds, DAOs, family offices) who require reserve verification as a prerequisite for large positions.

**Frequency**:
- **Continuous**: Every significant market stress event or competitor incident creates a simultaneous trust evaluation moment across all managed vaults
- **Episodic (high-stakes)**: Every new institutional capital conversation requires a due diligence process in which reserve verification is a standard prerequisite — and is currently either skipped or handled by expensive traditional audits
- **Periodic**: Some vault operators publish manual transparency reports quarterly; most have no formal reserve verification

**Severity**:
- TVL flight during market stress: the November 2022 FTX collapse removed $5–15B from DeFi TVL within 72 hours, concentrated in protocols without explicit, credible trust signals. Mid-size vaults ($10M–$100M TVL) can lose 30–60% of deposits in a stress event when competitors with stronger brand/audit history do not
- Institutional capital locked out: capital allocators managing >$5M typically require reserve attestation as due diligence — this segment is currently inaccessible to smaller/newer vault managers without it
- Traditional audit cost and latency: $15k–$100k per engagement, 4–12 weeks turnaround, retrospective only

---

## Evidence

> Confidence: **Validated** (direct market evidence) / **Assumed** (team belief, market observation) / **Unknown** (needs research)

| Evidence point | Confidence | Source |
|---|---|---|
| TVL flight during stress events is concentrated in vaults without credible trust signals | Validated | On-chain TVL data from DeFi Llama during Nov 2022, Jun 2022 (Celsius), Mar 2023 (SVB); Aave/Compound retained TVL relative to smaller protocols |
| Managed vault operators currently have no privacy-preserving verification tool | Validated | Competitive landscape review: Chainlink PoR is transparent (designed for asset-backing verification, not vault solvency); traditional audits are slow/expensive; no ZK-based PoS product exists for DeFi vault managers |
| Institutional capital allocators require reserve attestation as a prerequisite | Assumed | Observed pattern in DeFi institutional adoption; requires design partner confirmation |
| Vault managers experience fundraising friction attributable specifically to lack of verification | Assumed | Inferred from market structure; requires 3+ design partner interviews to validate directly |
| Vault managers would pay a SaaS subscription to solve this | Unknown | No direct evidence; core demand validation question |

**Research gaps**:
- [ ] How many on-chain vault managers globally have >$1M TVL and are actively seeking institutional capital? (TAM precision)
- [ ] What verification evidence do institutional DeFi allocators currently require, and would a ZK proof satisfy it as standalone or complement-only?
- [ ] How much do vault managers currently spend on trust/verification activities (audits, reporting overhead, BD time)?
- [ ] Would the company's own DEX vault team use and validate this? (First customer confirmation)

---

## Root Cause Analysis

**Surface**: Vault managers resort to ad-hoc trust signals — Twitter threads, manual transparency reports, community reputation — because no credible automated verification tool exists for their specific situation.

**Underlying**: Existing verification mechanisms are poorly matched to the managed vault context. Traditional audits are designed for centralised entities with periodic reporting cycles and full books access. Chainlink Proof of Reserve verifies off-chain asset backing for RWA tokenisation — not on-chain vault solvency against liabilities. CEX-style Merkle tree PoR exposes individual positions. No existing primitive serves a vault manager who needs "prove sufficiency without revealing."

**Root**: The financial trust infrastructure inherited by DeFi was designed for centralised intermediaries where full transparency to a trusted auditor is the mechanism. DeFi is permissionless, continuous, and competitive — vault managers have legitimate privacy requirements (protecting trading strategies, LP composition, position concentration). Zero-knowledge proofs are the only cryptographic mechanism that closes this gap: they allow a vault manager to make a mathematically verifiable public claim about reserve sufficiency without revealing the underlying data.

---

## Problem Scope

**In scope**: The trust verification gap for on-chain DeFi vault managers whose positions are directly chain-inspectable. Generating, publishing, and verifying ZK proofs that attest to a reserve floor (v1: on-chain balance ≥ self-declared threshold). The vault manager's proof-generation experience and the depositor/counterparty verification experience.

**Out of scope**:
- Off-chain and hybrid custodial operators (data integrity outside ZK system scope — v2)
- Cross-chain vault aggregation spanning multiple L1/L2s in a single proof (v2)
- Full assets-vs-liabilities solvency modeling requiring liability-side ingestion (v2)
- Regulatory compliance reporting (v2 extension)
- Vault manager operational dashboards, analytics, or investor reporting beyond the proof itself

**Adjacent problems we're aware of but ignoring**:
- General DeFi smart contract auditing
- Investor reporting dashboards and portfolio analytics
- Protocol-level governance tooling
- Tax and accounting for vault operators

---

## Hypothesis

If we solve this problem, we expect:

- **User outcome**: A vault manager can generate and publish a cryptographically verifiable ZK proof of reserve sufficiency in under 5 minutes, without revealing positions. Depositors and institutional counterparties can independently verify the proof on-chain or via a verification badge. Vault managers report reduced due diligence friction in institutional conversations and measurably lower TVL volatility during market stress events.
- **Business outcome**: 5+ paying vault manager customers within 30 days of MVP launch; ARR >$50k within 6 months; at least one institutional capital allocation event where the proof was cited as a contributing factor.
- **Falsification**: If vault managers don't experience meaningful trust-related friction (i.e. TVL flight isn't attributable to lack of verification, or institutional allocators don't require reserve attestation), the problem is misdiagnosed. If institutional allocators universally require traditional audit alongside ZK proof (rendering the ZK proof redundant), the value prop is v2 at best.

---

## Debate Record

_Populated during Step 2 debate — see `debate-log.md`_

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | Platform liability structuring required; ZK circuit audit path must be named before Step 3 |
| Compliance (ad-hoc) | Defensible in U.S. & EU with mitigations | Platform is tooling, not attestation service; standard B2B disclaimers + vault manager as declarant |
| DeFi Expert (ad-hoc) | Viable with conditions | ZK proof alone won't unlock institutional capital; must be positioned as complement to, not replacement for, traditional due diligence |
| CPO | Support | Strong wedge; DEX as first customer removes cold-start risk; GTM plan for anchor customers needed |
| PM | Support | ICP is now sharp; three product requirement questions need answers before user stories |
| UX | Conditional Support | Verification UX is the product; research on how counterparties evaluate trust must precede user story lockdown |
| Tech Lead | Conditional Support | 3-month scope requires narrowing to single-chain, balance ≥ threshold model; Noir/Circom path tractable; existing circuit research available |

**Gate**: [x] Debate complete [x] CPO supports [x] DA — No hard blockers [x] Proceed to Step 2.3 approved

_Conditions carried forward to Step 2.3 — see debate-log.md Step 2 entry_
