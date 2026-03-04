---
title: Idea Brief — Confidential Vaults
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)\
> **Status**: ✅ Complete — updated post-debate 2026-03-03\
> **Debate**: CPO (conditional support), PM (support). Ad-hoc: DeFi Expert, Compliance, Tech Lead. See [debate-log.md](debate-log.md).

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
| Trusted TEE Enclave (e.g. Intel SGX, AWS Nitro) | Single trusted hardware enclave holds keys and runs auction logic; remote attestation lets users verify code without seeing state | Faster to MVP; 3-month POC constraint is achievable; single-point-of-failure is acceptable for early validation | **Deprioritised for production** — single point of failure and hardware vulnerability history (Plundervolt, SGAxe) erode institutional trust; not the right production target. **Retained as POC architecture** — Tech Lead recommends single TEE for ingress/egress validation before committing to full MPC/FROST |
| ERC-5564 Stealth Addresses (Umbra) | Standard for one-time stealth deposit addresses using ECDH — recipient derives and owns their deposit address; deposits appear as unrelated EOA transfers; on-chain announcement log enables scanning | Ingress privacy only is sufficient; recipient key ownership is acceptable; on-chain announcement footprint is acceptable | Solves ingress only — egress (withdrawal) is publicly visible on-chain when the recipient spends; no confidential auction logic; no compliance auditor mechanism; custody model (recipient owns key) is incompatible with the MPC pool model required for egress unlinking. Umbra is a direct competitor for the ingress UX but not the full product. |
| Off-chain OTC / Dark Pool | Traditional dark pool with off-chain matching and on-chain settlement only; no confidential compute | Speed to market is paramount and trust in the operator is sufficient; regulatory environment for dark pools is navigable | Centralised operator trust model; no meaningful differentiation from existing OTC desks; does not use our blockchain infrastructure expertise; low defensibility |

**Shape chosen for this pipeline run**: **MPC Logical Vault on Acurast** — leverages our in-house EVM/protocol expertise, the existing Acurast ecosystem relationship, and FROST distributed key management to avoid single points of failure. Provides infrastructure-level privacy (not just protocol-level), and the Auditor Key pattern gives institutional buyers a compliance-credible answer without compromising the privacy model.

**POC architecture clarification** (added post-Step 1 debate): The Tech Lead has recommended a phased approach — use a single TEE (AWS Nitro) or managed MPC-as-a-service (Lit Protocol) for the POC to validate the ingress/egress privacy mechanics within the 3-month constraint. The full Acurast MPC + FROST design is the Step 7 production target, contingent on three spikes completing (FROST on Etherlink, Acurast SLA confirmation, indexing approach). These are parallel tracks, not sequential gates.

**Analogy check**: The product uses "Logical Vault" — a safety-deposit-box or treasury metaphor. This holds for the concept of securing and managing assets under controlled access. It misleads in one critical way: a traditional vault is a single physical location, while this "vault" is deliberately distributed across thousands of unconnected addresses with no central deposit point. Teams and users should not infer that funds pool at any single address — the entire point is that they don't. The "vault" is logical, not physical or contractual.

---

## Initial Assumptions

1. Token sellers with significant positions experience meaningful, recurring value loss due to on-chain auction strategy visibility — the pain is acute enough to pay for a solution.
2. Acurast's MPC compute layer can handle the monitoring and signing requirements at production scale (thousands of deposit addresses, concurrent auctions).
3. FROST threshold signature scheme is sufficiently mature and audited for production use on Etherlink.
4. Institutional users (founders, VCs, DAOs) will accept MPC operator trust in exchange for the privacy and compliance auditability the system provides.
5. ~~The regulatory environment in target jurisdictions permits privacy-preserving auction infrastructure without triggering market manipulation, AML, or disclosure regulations~~ **Updated post-debate**: U.S. operations are explicitly excluded at MVP — the privacy architecture triggers BSA/FinCEN money transmission exposure analogous to Tornado Cash. Target jurisdiction is UAE (VARA) or Switzerland (FINMA/DLT Act). The Auditor Key must be redesigned as a real-time compliance oracle (not just post-hoc audit access), and KYC must gate deposit address issuance at the MPC layer. Formal legal opinion required before Step 4.
6. ~~A viable revenue model (per-auction fee or TVL-based) can generate meaningful unit economics~~ **Updated post-debate**: Revenue model is resolved as **basis points on settled auction volume (10–25bps recommended) + minimum floor fee per auction ($2,000–$5,000)**. TVL-based and subscription models ruled out. Remaining open item: fee denominator (USD vs. token-denominated) for illiquid tokens with no reliable price feed.
7. The build is achievable within the 3-month constraint — **updated risk profile**: Full Acurast MPC + FROST system is unlikely within 3 months without spike results. POC scoped to ingress/egress privacy mechanics only (no auction logic), using a single TEE, is achievable within 3 months.
8. There is a design partner (named organisation willing to provide early signal) in the founder/VC/DAO token management space accessible through existing ecosystem relationships.

---

## Open Questions Before Step 2

> Status legend: ✅ Resolved | ⚠️ Partially resolved | ❌ Outstanding — blocks Step 2 | 🔧 Outstanding — spike in parallel

**❌ 1. Prior architecture document (Epic 3)**: Epic 3 in the submitted user stories notes "(Remains largely the same as previous)." Is there a prior architecture or pipeline document? If yes, CPO, PM, DeFi Expert, Compliance, and Tech Lead all need to review it before the Problem Statement debate begins — it likely contains state management, settlement mechanics, and auction logic decisions that cannot be changed without replanning. **Blocks Step 2.**

**❌ 2. Bidder discovery mechanism**: How do bidders find auctions in a fully private system? Options are (a) pre-approved bidder registry notified via secure off-chain channel, (b) seller sources their own bidder pool and system handles private execution, or (c) protocol-maintained accredited bidder registry. The answer determines whether "Dutch Auction" is the accurate mechanism or whether "confidential bilateral OTC with settlement" is the honest POC description. **Team must state their hypothesis before Step 2.**

**❌ 3. POC address monitoring scale**: Rough order of magnitude — ~100 deposit addresses or ~100,000? These require different infrastructure approaches. **Team must state before Step 2.**

**⚠️ 4. Revenue model**: Resolved as basis points on settled volume + floor fee. Remaining open item: fee denominator for illiquid tokens with no reliable price feed (USD-denominated vs. token-denominated fee). Must be resolved in Step 2.3.

**✅ 5. Regulatory jurisdiction**: Resolved — UAE (VARA) or Switzerland (FINMA/DLT Act) as operating entity anchor. U.S. explicitly excluded at MVP. Formal legal opinion required before Step 4.

**✅ 6. First customer hypothesis**: Resolved as B2B institutional — founders post-vesting, VC funds managing token portfolios, DAO treasuries. GTM channel hypothesis required at Step 2.

**🔧 7. FROST on Etherlink**: Existing audited implementation vs. custom build is a 6–8 week scope difference. Spike to be run in parallel with Steps 2–2.7.

**🔧 8. Acurast MPC SLAs**: Liveness guarantees and node failure escalation path unconfirmed. Spike to be run in parallel with Steps 2–2.7.

**🔧 9. Address monitoring indexing approach**: Native RPC polling vs. third-party indexer vs. custom Etherlink light client — latency and reliability at POC scale. Spike to be run in parallel with Steps 2–2.7.

---

## Strategic Signals

- **Rough alignment with company vision**: **High** — DeFi/capital markets expertise, Etherlink ecosystem, genuine blockchain-adds-value use case, institutional financial infrastructure
- **Rough alignment with ICP**: **Medium** — serves crypto-native institutional/sophisticated segment (not retail); revenue per transaction is high but user count is lower than retail products
- **New capability required**: **Yes** — MPC infrastructure management, Acurast confidential compute integration, FROST signing implementation; these are buildable with in-house protocol expertise but represent meaningful new surface area
- **Estimated complexity**: **High** — distributed key management, simultaneous address monitoring at scale, FROST signing, confidential compute coordination, auditor key management
- **AI replication test**: **No** — this is protocol/infrastructure work with embedded MPC complexity; the value lives in the distributed key architecture and FROST implementation, not in any UI or logic that can be replicated with agentic tooling in a weekend
- **Embedded knowledge signal**: **Knowledge** — value lives in the MPC key management architecture, FROST threshold signing implementation, Acurast integration, and the audit/compliance model; not purely features
- **18-month durability**: **Likely** — privacy-preserving financial infrastructure is an infrastructure-level moat; the compliance auditor key pattern is novel and creates a category-defining position; ZK auction tooling will improve but the MPC operator trust model serves different (compliance-heavier) institutions than ZK-first approaches
- **Regulatory risk signal**: **High** — privacy architecture triggers AML/mixing exposure in U.S. and EU without significant compliance architecture redesign. UAE/Switzerland structuring is the viable path; formal legal opinion is a hard dependency before Step 4. Added post-Step 1 debate.

> **Flags from Step 1 debate**:
> - High complexity × 3-month constraint requires POC to be scoped to ingress/egress privacy mechanics only — no auction logic at POC stage.
> - Bidder discovery is an unresolved structural gap: the product is only a Dutch Auction if bidders can find the auction. If they can't, it's a private bilateral settlement system with a price curve. These have different GTM, competitive, and regulatory profiles.
> - Compliance architecture (KYC gating, sanctions screening, transaction monitoring, Travel Rule) must be designed in from Step 2 — it is not addable later without a full architecture rebuild.
> - **ERC-5564 / Umbra** is a direct competitor for the ingress UX. The POC (ingress/egress only) will look indistinguishable from Umbra during validation. Step 2.5 demand validation must test the *auction* value proposition specifically — otherwise the team validates a market Umbra already serves. Umbra must appear in the Step 2.3 competitive landscape.

---

_Project slug_: `confidential-vaults`\
_Created_: 2026-03-03
