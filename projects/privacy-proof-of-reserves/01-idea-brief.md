---
title: Idea Brief — Privacy Proof of Reserves
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: Privacy based proof of reserves for vault managers to demo they're legit

**Restated for clarity**: A privacy-preserving proof-of-solvency system that allows digital asset vault managers to cryptographically demonstrate to counterparties, depositors, and investors that their reserves meet or exceed their liabilities — without revealing specific holdings, positions, or individual wallet balances.

---

## Initial Framing

### What problem might this solve?

Vault managers who custody or manage digital assets on behalf of users and investors are caught in a dilemma: proving solvency requires either exposing sensitive position data to competitors, or relying on slow, expensive third-party auditors who create centralised trust dependencies. Depositors have no independent, real-time way to verify that funds exist — a gap that has driven significant TVL flight following high-profile collapses (FTX, Celsius, Genesis).

### Who might this be for?

Primary hypothesis: **on-chain DeFi vault operators** — yield aggregators (Yearn-style), protocol-managed reserve vaults, tokenised asset fund managers, and multi-sig treasury operators where positions are directly inspectable on-chain. These users are Segment 2 (Crypto-Native/Web3 Power Users) and Segment 6 (B2B Protocol/Ecosystem Partners) from `company/target-market.md`. The company's own DEX operates a tokenised commodity vault and is a natural first customer.

Secondary segment (v2+): off-chain and hybrid custodial operators — technically harder due to data integrity issues outside the ZK system; not in scope for POC.

### What would success look like?

For a vault manager: generate and publish a ZK proof attestation in under 5 minutes; counterparties and depositors can independently verify solvency without the vault manager exposing positions; vault managers report reduced "trust overhead" in fundraising conversations and measurably lower depositor churn.

For the company: 5+ paying vault manager customers at MVP; proof format emerging as a recognisable standard in managed DeFi vaults; first unit economics validated for SaaS subscription model.

### How might it create value?

- **For the user**: Prove legitimacy without opening the books. Raise capital faster, retain depositors through market stress events, compete with larger protocols on trustworthiness rather than brand alone.
- **For the company**: SaaS subscription revenue from vault managers; strategic network effects if ZK proof attestation becomes table stakes; position as infrastructure for the DeFi trust layer — directly extending existing DEX relationships and expertise.

---

## Product Shape Disambiguation

> Before expanding this idea, strip the product type from the 1-liner and enumerate the shapes that could address the underlying problem.

**The underlying problem** (no product type, no solution):
> Vault managers holding digital assets on behalf of users or investors cannot demonstrate solvency and legitimacy to stakeholders without either (a) exposing sensitive position data to competitors and counterparties, or (b) depending on slow, expensive, centralised third-party auditors who introduce trust intermediaries rather than removing them. Stakeholders have no independent, verifiable way to confirm that funds exist — a gap that destroys trust acutely during market stress events and chronically suppresses TVL growth for legitimate managers.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| ZK Proof of Solvency Platform | Software platform where vault managers connect vaults, generate ZK proofs attesting reserves ≥ liabilities, and publish verifiable on-chain attestations | Privacy is a hard requirement; verifiability must be trustless; defensibility must come from cryptographic correctness rather than features | — (chosen) |
| Third-party attestation marketplace | Facilitate faster audits by connecting vault managers with a network of independent auditors; faster turnaround than Big4 | Low technical appetite from target market; speed-to-market is the primary concern; auditor supply is predictable | Requires human scaling — violates 100%+ margin constraint. Doesn't innovate on the trust model: attestation is still centralised |
| Transparent on-chain accounting dashboard | Real-time public visibility into vault positions with UI, access controls, and notifications | Vault manager has no privacy requirement; target audience is purely retail depositors who want basic visibility | Doesn't solve the core problem — privacy is a feature constraint, not a UI problem |
| Compliance/regulatory reporting SaaS | Format and submit reserve attestations to regulators in required formats; handle cross-border reporting | Primary buyer is a compliance officer; regulatory mandate already exists | Narrower scope, high regulatory dependency, sales cycle uncertainty. Could be a v2 extension of the ZK platform |

**Shape chosen for this pipeline run**: **ZK Proof of Solvency Platform** — because the core value proposition is "prove without revealing," which is a cryptographic problem, not a UX or marketplace problem. Zero-knowledge proofs are the only mechanism that allows a vault manager to make a publicly verifiable, trustless claim about their reserve ratio without exposing individual positions. This shape aligns with in-house EVM/Solidity and cryptography expertise, creates defensibility through accumulated ZK circuit design and audit relationships, and has no structural equivalent in the current DeFi tooling landscape for managed vaults.

**Analogy check**: The closest mental model is "Proof of Reserves as used by centralised exchanges (Kraken, Binance, Coinbase)." That analogy partially holds — same goal of proving solvency — but misleads in two critical ways: (1) CEX PoR typically uses Merkle tree approaches where individual account balances are provably included in the total; vault managers manage *pooled funds* for known counterparties, not a list of individual user balances — the proof structure is different. (2) CEX PoR is designed for periodic, scheduled publication; this product targets on-demand and continuous verification. Do not inherit CEX PoR architecture as the solution. The better technical analogy is **zkSolvency** research (academic work on ZK proof of solvency for financial institutions).

---

## Initial Assumptions

1. Vault managers experience genuine friction from the trust/transparency dilemma frequently enough — and acutely enough during fundraising and market stress — to change behaviour and pay for a solution
2. ZK proof generation for "assets ≥ liabilities" can be made sufficiently accessible (in terms of UX and operational overhead) for non-cryptographer vault managers to operate without dedicated ZK engineers on staff
3. The ZK circuit design for proving reserve sufficiency without revealing individual positions is technically tractable within a 3-month scope — existing academic work (zkSolvency) provides foundations; novelty is in productising and auditing, not pure research
4. Regulatory acceptance of ZK attestations — either as standalone evidence or as a complement to traditional audits — is sufficient for the target market's immediate needs
5. The on-chain DeFi vault segment is large enough to support recurring SaaS revenue at the required margin; TVL in managed DeFi vaults exceeds $10B across protocols, but the number of distinct vault operators is the real TAM question
6. On-chain position data is accessible and sufficiently structured for automated ZK proof generation without requiring vault operators to manually input position data

---

## Open Questions Before Step 2

1. **ICP precision**: Which vault operator type is the sharpest starting wedge — DeFi yield protocol (Yearn/Convex-style), protocol-managed insurance/reserve fund, tokenised asset manager, or DAO treasury? Each has different ZK proof requirements, different sales motions, and different urgency.
2. **ZK tractability**: What does a credible first-version ZK circuit look like — and is it achievable in 3 months by the in-house team? Does the team have Circom/SnarkJS or Noir expertise, or does this require ramp-up? Is there an existing open-source proof-of-solvency circuit we can build on?
3. **Proof verification UX**: Who verifies the proof — sophisticated counterparties (who can run on-chain verification themselves) or retail depositors (who need a UI)? This changes the frontend scope significantly.
4. **Regulatory positioning**: Does publishing a ZK attestation trigger any classification as a financial reporting obligation in target jurisdictions? Or does privacy-preservation actually help by keeping sensitive data off-chain?

---

## Strategic Signals

- **Rough alignment with company vision**: **High** — blockchain/ZK as genuine advantage over incumbents; targets a market where TradFi solution (audits) is slow, expensive, and centralised; natural extension of existing DeFi/DEX infrastructure
- **Rough alignment with ICP**: **High** — Segment 2 (Crypto-Native Web3 users as vault operators) and Segment 6 (B2B Protocol/Ecosystem Partners); company's own DEX is a first customer
- **New capability required**: **Yes/Partial** — ZK circuit design (Circom/Noir/SnarkJS) is adjacent to but distinct from EVM/Solidity. Team has deep EVM; ZK-specific work may require ramp-up or specialist. Flagged as a Step 2 question.
- **Estimated complexity**: **High** — ZK cryptography is genuinely hard; UX simplification on top of ZK (making it operator-accessible) is also non-trivial. Scope management will be critical.
- **AI replication test**: **No** — ZK circuit design, cryptographic correctness, and trusted proof systems are not weekend-project territory. Accumulated audit relationships and circuit correctness create a real moat.
- **Embedded knowledge signal**: **Knowledge** — value lives in ZK circuit correctness, security audit relationships, and accumulated proof track record. Not replicable by features alone.
- **18-month durability**: **Likely** — ZK proof systems are becoming more accessible tooling-wise, but building a *trusted, audited, production-grade* proof of solvency system takes time and institutional relationships that AI does not shortcut. The trust layer is the moat, not the tooling.

---

_Project slug_: `privacy-proof-of-reserves`
_Created_: 2026-02-27
