---
title: Idea Brief — Confidential Vaults
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: A privacy-preserving asset management system built on Etherlink and Acurast's confidential compute layer, enabling Locked Token Strategies (specifically Dutch Auctions) where all logic, bidding, and balances are hidden from public on-chain observers via a "Logical Vault" MPC architecture.

**Restated for clarity**: An MPC-powered system on Etherlink that allows large token sellers to execute Dutch Auctions without on-chain visibility — deposit addresses appear as unrelated EOAs to external observers, internal balances and auction logic run entirely within Acurast's confidential compute environment, and withdrawals are funded from MPC-controlled addresses unlinked to the original deposit, preventing forensic correlation. A designated Auditor Key enables selective disclosure to compliance officers without making internal state public.

---

## Initial Framing

### What problem might this solve?

Large token holders executing structured sale strategies (e.g. Dutch Auctions) on public blockchains risk revealing their intent to the market: a large deposit into a known "Auction Contract" signals a sell-off and causes front-running and adverse price impact before the strategy can execute. This forces sellers to either accept significant value loss or avoid on-chain strategies entirely.

### Who might this be for?

**Initial hypothesis**: Sophisticated crypto-native token sellers — founders post-vesting, VC funds managing token portfolios, DAO treasuries executing structured divestiture. These users have meaningful position sizes (the pain is proportional to size) and existing crypto infrastructure literacy. This maps to **Segment 2: Crypto-Native / Web3 Power Users** from `company/target-market.md`, with a potential B2B layer serving institutional token management desks. Compliance officers within those institutions are a secondary user (Auditor Access).

### What would success look like?

A seller executes a Dutch Auction for a significant token position — deposits, bidding, settlement, and withdrawal — with zero on-chain traceability connecting their wallet to the auction or to other participants. A compliance officer can independently verify the auction was executed fairly and the vault is solvent, without that information being publicly visible. For the company: recurring fee revenue on auction volume from repeat institutional users.

### How might it create value?

- **For the user**: Eliminates market impact from front-running; enables fair price discovery on large token positions; provides compliance-friendly auditability without sacrificing privacy
- **For the company**: Fee revenue on auction volume (high-value transactions, natural unit economics); embedded protocol expertise moat (MPC/FROST infrastructure is hard to replicate); early positioning in privacy-preserving institutional DeFi infrastructure — a category that is nascent but growing

---

## Product Shape Disambiguation

> Before expanding this idea, strip the product type from the 1-liner and enumerate the shapes that could address the underlying problem.

**The underlying problem** (no product type, no solution):
> Token holders with large positions cannot execute structured sales (such as Dutch Auctions) on public blockchains without broadcasting their intent to the market — causing front-running, adverse price impact, and value destruction before the strategy completes.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| MPC Logical Vault (chosen) | MPC cluster manages thousands of unconnected deposit EOAs; auction logic runs off-chain in confidential compute; FROST signing enables withdrawals from any managed address | Privacy must be infrastructure-level, not just protocol-level; compliance auditability is a hard requirement; Acurast partnership makes this buildable in-house | — (chosen) |
| ZK Auction Protocol | Auction logic on-chain with ZK proofs hiding individual bid amounts and participation; settlement verifiable on-chain | On-chain verifiability is paramount and trust-minimisation is the core product value; ZK tooling is mature enough for the specific circuit | Requires custom ZK circuit development we don't have in-house; does not hide the existence of the auction or participants' on-chain activity at the contract level |
| Trusted TEE Enclave (e.g. Intel SGX) | Single trusted hardware environment runs auction logic; simpler than MPC | Faster to MVP; partnership with TEE provider exists; single-point-of-failure is acceptable | Single point of failure is unacceptable for institutional funds; hardware attestation vulnerabilities (speculative execution attacks) represent unacceptable risk |
| Off-chain OTC / Dark Pool | Traditional dark pool with off-chain matching and on-chain settlement only; no confidential compute | Speed to market is paramount and trust in the operator is sufficient; regulatory environment for dark pools is navigable | Centralised operator trust model; no meaningful differentiation from existing OTC desks; does not use our blockchain infrastructure expertise; low defensibility |

**Shape chosen for this pipeline run**: **MPC Logical Vault on Acurast** — leverages our in-house EVM/protocol expertise, the existing Acurast ecosystem relationship, and FROST distributed key management to avoid single points of failure. Provides infrastructure-level privacy (not just protocol-level), and the Auditor Key pattern gives institutional buyers a compliance-credible answer without compromising the privacy model.

**Analogy check**: The product uses "Logical Vault" — a safety-deposit-box or treasury metaphor. This holds for the concept of securing and managing assets under controlled access. It misleads in one critical way: a traditional vault is a single physical location, while this "vault" is deliberately distributed across thousands of unconnected addresses with no central deposit point. Teams and users should not infer that funds pool at any single address — the entire point is that they don't. The "vault" is logical, not physical or contractual.

---

## Initial Assumptions

1. Token sellers with significant positions experience meaningful, recurring value loss due to on-chain auction strategy visibility — the pain is acute enough to pay for a solution.
2. Acurast's MPC compute layer can handle the monitoring and signing requirements at production scale (thousands of deposit addresses, concurrent auctions).
3. FROST threshold signature scheme is sufficiently mature and audited for production use on Etherlink.
4. Institutional users (founders, VCs, DAOs) will accept MPC operator trust in exchange for the privacy and compliance auditability the system provides.
5. The regulatory environment in target jurisdictions permits privacy-preserving auction infrastructure without triggering market manipulation, AML, or disclosure regulations — **highly uncertain; DA will probe hard at Step 2**.
6. A viable revenue model (per-auction fee or TVL-based) can generate meaningful unit economics at the transaction sizes this targets.
7. The build is achievable within the 3-month constraint — **flagged as high risk given MPC infrastructure complexity**.
8. There is a design partner (named organisation willing to provide early signal) in the founder/VC/DAO token management space accessible through existing ecosystem relationships.

---

## Open Questions Before Step 2

1. **Revenue model**: Fee on auction volume, fixed fee per strategy setup, or TVL-based protocol fee? Each has different unit economics and GTM implications — this must be explicit before Step 2.3.
2. **First customer**: Who specifically is the target early adopter? A named VC fund, a protocol team managing a token unlock, a DAO treasury? The GTM for this product is B2B institutional — we need a channel hypothesis.
3. **Acurast production readiness**: Is Acurast's MPC infrastructure production-ready at the required scale, or is this dependent on a roadmap delivery? What are the service-level guarantees?
4. **Regulatory exposure**: Does hiding auction strategy and participant identity conflict with market manipulation disclosure rules, AML/CTF obligations, or securities regulations in any target jurisdiction? This is the highest-risk open question.
5. **FROST on Etherlink**: Is FROST threshold signature support confirmed and audited on Etherlink? Is there an existing implementation or does this require custom development?
6. **"Previous document" reference**: Epic 3 in the submitted user stories notes "(Remains largely the same as previous)." Is there a prior architecture or pipeline document that feeds into this project, or is this a fresh start from the idea stage?

---

## Strategic Signals

- **Rough alignment with company vision**: **High** — DeFi/capital markets expertise, Etherlink ecosystem, genuine blockchain-adds-value use case, institutional financial infrastructure
- **Rough alignment with ICP**: **Medium** — serves crypto-native institutional/sophisticated segment (not retail); revenue per transaction is high but user count is lower than retail products
- **New capability required**: **Yes** — MPC infrastructure management, Acurast confidential compute integration, FROST signing implementation; these are buildable with in-house protocol expertise but represent meaningful new surface area
- **Estimated complexity**: **High** — distributed key management, simultaneous address monitoring at scale, FROST signing, confidential compute coordination, auditor key management
- **AI replication test**: **No** — this is protocol/infrastructure work with embedded MPC complexity; the value lives in the distributed key architecture and FROST implementation, not in any UI or logic that can be replicated with agentic tooling in a weekend
- **Embedded knowledge signal**: **Knowledge** — value lives in the MPC key management architecture, FROST threshold signing implementation, Acurast integration, and the audit/compliance model; not purely features
- **18-month durability**: **Likely** — privacy-preserving financial infrastructure is an infrastructure-level moat; the compliance auditor key pattern is novel and creates a category-defining position; ZK auction tooling will improve but the MPC operator trust model serves different (compliance-heavier) institutions than ZK-first approaches

> **Flag**: High complexity × 3-month constraint is a tension that will need explicit scope surgery at Step 8. The POC cannot be the full system — it must test one core assumption with a minimal infrastructure footprint.

---

_Project slug_: `confidential-vaults`\
_Created_: 2026-03-03
