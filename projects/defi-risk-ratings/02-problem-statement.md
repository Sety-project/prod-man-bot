---
title: Problem Statement
---

# Problem Statement

> **Pipeline**: Step 2 of 9\
> **Purpose**: Define the problem precisely and validate it's worth solving.\
> **Debate required**: Devil's Advocate (first), CPO, PM, UX, Tech Lead

---

## The Problem

**Problem statement** (one sentence, precise):
> DeFi participants deploying capital across protocols have no reliable, incentive-aligned source of ongoing risk assessment — existing audit firms produce one-off reports with no financial accountability for missed risks, leaving users to rely on static audits, anonymous Twitter opinions, or their own under-equipped analysis before committing funds to protocols that could be exploited, rug-pulled, or financially unsound.

**Affected user**:
Crypto-native DeFi power user (Segment 2 from `company/target-market.md`). Actively manages a multi-protocol portfolio across lending, DEX, and yield farming platforms. Holds $10K–$500K+ in on-chain positions. Makes allocation decisions weekly or more frequently. Has been burned at least once by a protocol exploit, depeg event, or rug pull — or knows someone who has.

**Frequency**: Weekly to daily. Every new protocol interaction or position rebalance requires a risk judgment call. New protocols and yield opportunities appear continuously.

**Severity**: Financial loss — partial or total. The median DeFi exploit in 2024–2025 resulted in >$5M in user losses per incident. Individual user losses range from hundreds to hundreds of thousands of dollars. Beyond direct loss: opportunity cost from over-allocating to "safe" protocols due to inability to assess newer ones, and time cost of manual due diligence (reading audits, checking TVL trends, monitoring governance proposals).

---

## Evidence

> Rate your confidence in each: **Validated** (direct user evidence) / **Assumed** (team belief) / **Unknown** (needs research)

| Evidence point | Confidence | Source |
|---|---|---|
| DeFi users suffer material losses from protocol exploits and rug pulls | Validated | DefiLlama hack tracker: $5.8B+ cumulative losses. Rekt.news database. Public on-chain evidence. |
| Existing audit firms have no financial accountability for missed vulnerabilities | Validated | Standard audit engagement terms explicitly disclaim liability. No auditor has been slashed or penalised for a missed exploit in a protocol they audited. Strengthened by competitive-intel (2026-03-11): CertiK-audited Swaprum ($3M rug pull), Merlin DEX ($1.8M), and Arbix Finance ($10M) all exploited via admin privilege abuse flagged as informational-only in audits [Source: DL News; Halborn Top 100 DeFi Hacks 2025]. Zellic published guidance explicitly stating audits do not guarantee protocol safety [Source: Zellic blog]. |
| Users find current risk information insufficient for decision-making | **Partially Validated** | Upgraded from Assumed based on competitive-intel (2026-03-11). Supply-side evidence: industry-wide documentation from trusted security firms acknowledging audit-only due diligence is insufficient (Halborn report, Zellic guide). This is supply-side confirmation of the problem, not yet direct user research — direct user interviews remain a research gap. |
| Users would pay for better risk information or trust stake-backed ratings | Unknown | No willingness-to-pay data. Closest proxy: DeFi users pay for alpha tools (Nansen, Dune dashboards, DeBank Pro). |
| Qualified risk analysts would participate in a stake-to-rate model | Unknown | No supply-side research. Hypothesis based on existence of independent security researchers and bug bounty participants. |

**Research gaps** (what we need to learn before high confidence):
- [ ] Direct user interviews with active DeFi allocators — do they actively seek risk information before deploying? What do they use today? What's missing?
- [ ] Supply-side validation — would independent security researchers / DeFi analysts stake capital to back their assessments?
- [ ] Willingness to pay — would consumers pay for access to stake-backed ratings, or do they expect risk info to be free?
- [ ] Competitive landscape deep-dive — what do Exponential.fi, DefiSafety, Gauntlet, and L2Beat risk frameworks actually offer, and how do users perceive them?

---

## Root Cause Analysis

Why does this problem exist?

- **Surface**: DeFi users lose money because they can't accurately assess protocol risk before committing capital.
- **Underlying**: The risk information ecosystem is broken in structure — audit firms are paid upfront with no ongoing accountability, free ratings (DefiSafety, Twitter) have no economic stake in accuracy, and sophisticated risk analysis (Gauntlet) is sold to protocols not retail users. The incentive structure produces risk information that is either expensive and static, or free and unreliable.
- **Root**: There is no mechanism that aligns a risk assessor's financial outcome with the accuracy of their assessment over time. Traditional finance solved this partially with credit rating agencies (which have their own problems), but DeFi has no on-chain equivalent where the rater's capital is at risk.

---

## Problem Scope

**In scope**: Protocol-level risk assessment for DeFi protocols (lending, DEX, yield farming, staking, bridges). The core problem is: "Is this protocol safe to deploy capital into, and how confident should I be?"

**Out of scope**:
- Token-level risk ratings (token price risk, tokenomics analysis) — different problem, different methodology
- Yield strategy ratings (composed of multiple protocol risks) — v2 after protocol ratings are proven
- Portfolio construction / advisory services — we provide risk data, not investment advice
- Replacing traditional audits — we complement them with ongoing, incentive-aligned assessment

**Adjacent problems we're aware of but ignoring**:
- Smart contract insurance (Nexus Mutual, InsurAce) — related but different product category
- Real-time exploit detection / monitoring (Forta, Hypernative) — complementary, not competing
- Governance risk and voting power concentration — important but adds massive scope

---

## Hypothesis

If we solve this problem, we expect:

- **User outcome**: DeFi participants make better-informed capital allocation decisions and experience fewer losses from protocol exploits, because they have access to continuously updated, stake-backed risk ratings from analysts with skin in the game.
- **Business outcome**: The platform captures fee revenue from rating access (target: protocol-level subscription or per-query fee), with a growing pool of staked capital that serves as both a credibility signal and a revenue base (protocol fee on staking rewards). Target: $X MRR within 6 months of launch (specific target to be set at Step 5).
- **Falsification**: The hypothesis is wrong if: (a) fewer than 20 qualified Risk Managers are willing to stake meaningful capital ($2K+) within 3 months of launch, (b) DeFi users do not change their allocation behaviour based on risk scores — i.e., scores exist but nobody checks them before deploying, (c) risk events cannot be objectively defined well enough to make slashing credible, or (d) Risk Manager 90-day retention rate falls below 50% — if analysts join but withdraw stakes within 60 days because reward economics don't work, the marketplace is unsustainable.

---

## Debate Record

_Populated during Step 2 debate — see `debate-log.md`_

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | CRA/investment advice classification must be assessed by compliance resource before Step 3 |
| CPO | Support | Cold start bootstrapping + competitive positioning needed; revenue model: staking take-rate |
| PM | Support | Scope slashing to smart contract exploits only for POC; define Risk Manager eligibility |
| UX | Support | POC must test both sides of marketplace; scores framed as info not advice |
| Tech Lead | Support | Testnet only, L2 deployment, multisig slashing oracle, audit budgeted for mainnet |

**Gate**: [x] Debate complete [x] CPO supports [ ] Proceed to Step 2.5 — conditional on resolving 4 items (see debate-log.md)
