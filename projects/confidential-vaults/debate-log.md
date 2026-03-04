---
title: Debate Log — confidential-vaults
---

# Debate Log — Confidential Vaults

> Running record of all persona debates for this project. Entries appended chronologically.

---

## Step 1 — Idea Brief Debate

**Date**: 2026-03-03
**Participating personas**: CPO, PM

---

### Debate: Idea Brief — Step 1

**Participating personas**: CPO, PM

---

#### CPO Perspective

This is a genuinely interesting infrastructure play in a space we know deeply — DeFi, capital markets, Etherlink ecosystem. The core problem is real: large token holders executing structured sales on public blockchains leak intent to the market, causing adverse price impact before the strategy executes. This is a painkiller for a specific, high-value segment (token sellers with significant positions: founders, DAOs, VCs post-unlock). The "Logical Vault" framing differentiates this from existing privacy coins or generic mixers by anchoring it to a specific financial strategy (Dutch Auctions) and embedding a compliance escape hatch (the Auditor Key). That's smart product design — it gives institutional users a credible answer when their compliance function asks "but can we audit this?"

Strategic alignment is strong: DeFi/capital markets is our deepest domain, Acurast/Etherlink is ecosystem we know, and the MPC/FROST architecture sits squarely in our in-house protocol expertise. The defensibility argument is infrastructure-level, not feature-level — the value lives in the distributed key management architecture, not in any single feature that can be copied.

My concerns at Step 1: (1) Monetisation model is unnamed — fee on auction volume, licensing, or TVL-based fee are all viable but have very different unit economics and GTM motions. This must be explicit before Step 2.3. (2) The complexity is objectively high — MPC infrastructure, address monitoring at scale, FROST signing — and the 3-month constraint will be brutal if we don't scope ruthlessly. (3) Who is the first customer? "Token sellers" is a category, not a named design partner. The GTM for this product is B2B institutional — we need a channel into that segment.

**Verdict**: Conditional support — strong strategic fit and genuine pain, but revenue model and first-customer hypothesis must be stated before proceeding past Step 2.3.

---

#### PM Perspective

The user stories submitted with this idea are already well-formed — that's unusual at Step 1 and gives us a head start. The five epics map clearly to the ingress/compute/egress lifecycle, and the Auditor Access story (US 5.1) is a clever product-level answer to a compliance concern that would otherwise be a blocker.

However, several critical gaps surface even at Step 1:

1. **User specificity**: "A User," "A Seller," and "A Compliance Officer" are roles, not users. We need named ICPs before we can write acceptance criteria. Who specifically is the Seller — a VC with vesting unlock? A project founder? A DAO treasury? These have different distribution channels, trust models, and regulatory exposure.

2. **Off-chain system trust**: US 3.1 ("manage a purely logical ledger") and US 4.1 ("withdrawal funded by a random address") both require users to trust the MPC cluster to correctly credit balances and execute withdrawals. What happens when the system is wrong, fails, or is compromised? The error states and dispute resolution paths are completely unspecified.

3. **Deposit detection scalability**: US 1.3 ("monitor thousands of generated deposit addresses simultaneously") is stated as a system requirement but with no constraint on latency, finality definition, or failure behaviour. This is the kind of underspecified requirement that blows timelines.

4. **Scope clarity**: The "Epic 3" note "(Remains largely the same as previous)" references a prior document that isn't in scope here — that's an open dependency the team needs to resolve. What does "the same as previous" mean in an artifact context?

The brief is coherent enough to proceed, but the PM flag is: the user stories submitted are architectural requirements dressed as user stories. They'll need significant refinement at Step 3 to become testable acceptance-criterion stories.

**Verdict**: Support — proceed to Step 2, with the note that ICP specificity and error-state coverage are required before Step 3 begins.

---

#### Tensions

- **CPO wants a named monetisation model before Step 2.3**; the brief doesn't surface one yet. This is not a blocker at Step 1 but must be resolved before the Quick Business Case.
- **CPO is concerned about GTM channel** (B2B institutional is hard); **PM is not in scope to resolve this yet** but agrees it must be addressed in the Problem Statement.
- **PM flags "previous document" dependency in Epic 3** — this suggests this idea has prior history outside the pipeline. The team should clarify whether prior architecture documents feed into this pipeline or if this is a fresh start.

#### Synthesis

The idea is coherent, strategically aligned, and targets a real pain in a market we know. The MPC/FROST/Acurast architecture provides genuine infrastructure-level defensibility — this is not a features product. Both CPO and PM support advancing, with conditions. The outstanding conditions (revenue model, ICP specificity, Epic 3 prior document) are all addressable at Step 2 and 2.3 — none is a Step 1 blocker.

The brief is approved. Advance to Step 2 (Problem Statement).

#### Gate: Proceed?

**Yes** — CPO and PM both support. Conditions noted for Step 2 and 2.3:
1. Revenue model must be stated explicitly at Step 2.3
2. ICP must be a named, specific segment (not "a user") before Step 3
3. Clarify whether prior architecture documents are canonical inputs to this pipeline

---

## Step 1 — Ad-Hoc Persona Input: Open Questions (Pre-Step 2)

**Date**: 2026-03-03
**Trigger**: Three open questions flagged at Step 1 gate required specialist input before Step 2 could run
**Participating personas**: DeFi Expert (ad-hoc), Compliance (ad-hoc)

---

### DeFi Expert

**On Q1 — Revenue Model**

Kill the TVL-based fee immediately. This is not a TVL product in any meaningful DeFi sense — capital enters, an auction clears, capital exits. There's no locked liquidity, no sustained TVL to meter. A TVL-based fee measures the wrong thing and creates perverse incentives (sellers keeping funds in the system longer than needed to reduce per-dollar cost).

The right model is **basis points on settled auction volume** — specifically on the notional USD value of tokens transacted at clearing price. This is how OTC desks and prime brokerage charge, and it aligns the fee with the outcome the seller cares about. At institutional position sizes ($1M–$5M notional being modest), 10–25bps generates meaningful per-auction revenue with no marginal cost. Add a **minimum floor fee per auction** (e.g. $2,000–$5,000) to prevent the system being used for small positions that don't justify infrastructure overhead.

Do not model a subscription. The buyers of this product are episodic users — a VC fund doesn't have a weekly token auction need. Subscription economics don't fit episodic high-value transactions.

**On bidder discovery (structural gap, not in original open questions)**

How do bidders find auctions? In a public Dutch Auction, the price curve is visible and any wallet can bid. In a fully private system, buyers don't know an auction is happening. This is a fundamental liquidity bootstrapping problem the brief doesn't address.

Options: (a) MPC notifies a pre-approved bidder registry via secure off-chain channel — effectively a private placement structure; (b) sellers source their own bidder pool and the system handles private execution; (c) protocol maintains a registry of accredited bidders who receive encrypted notifications. Option (a) or (b) is most viable at POC stage. This determines whether "Dutch Auction" is the right mechanism or just the aspirational one — a bilateral negotiated OTC trade with confidential settlement may be the honest POC description.

**On Q2 — Prior Document**: PM question primarily — but if the prior document includes specific auction mechanics, yield sources, or settlement rules, DeFi Expert must review it before Step 2.3. Auction mechanics directly shape fee structure.

**Assessment**: **Viable with conditions** — revenue model is solvable (basis points on volume), but the bidder discovery mechanism is an unresolved structural gap that will surface as a hard blocker at Step 5 if not addressed by Step 2.

---

### Compliance

**On Q3 — Jurisdiction**

The privacy architecture described in this brief is one of the highest-risk structures for a new product brief. Precise exposure follows.

**Core exposure**: US 4.1 — "withdrawal funded by a random address not necessarily the one I deposited into" — is structurally indistinguishable from a **cryptocurrency mixing service** to AML regulators. FinCEN's 2019 guidance on convertible virtual currency explicitly addressed mixers and tumblers as money transmission arrangements subject to BSA obligations. The Tornado Cash enforcement action (OFAC SDN listing, 2022; subsequent DOJ prosecution, 2023–2024) demonstrated that even non-custodial privacy protocols trigger sanctions and criminal liability. This product is custodial — the MPC cluster holds signing authority over user funds. Exposure is greater, not lesser.

The Auditor Key (US 5.1) is the right instinct but insufficient on its own. It does not satisfy:
- AML/CTF real-time monitoring obligations under Bank Secrecy Act (1970) / USA PATRIOT Act (2001)
- Travel Rule requirements under 31 CFR § 1010.410 — counterparty identification on transfers above threshold
- FATF Recommendation 16 — originator/beneficiary information must travel with transactions

**U.S. viability**: Very high risk. Even post-2025 with a more structured SEC approach, FinCEN and OFAC have not softened on privacy-preserving financial infrastructure. The product as described would likely be classified as an unlicensed money transmitter and potentially trigger sanctions risk. U.S. participation must be explicitly excluded at MVP pending a formal legal opinion. **Risk tier: High to Existential for U.S.-facing operations.**

**EU / UK viability**: MiCA (Regulation (EU) 2023/1114) does not directly regulate this category, but AMLD6 (EU) and Money Laundering Regulations 2017 (UK) apply to any crypto asset service provider handling client funds. The privacy architecture makes standard CDD/EDD implementation difficult — you cannot satisfy "know your transaction" obligations if the transaction chain is deliberately obscured. The Auditor Key must be enhanced to a real-time compliance oracle accessible to the operating entity's MLRO, not just post-hoc audit. **Risk tier: Moderate with significant compliance architecture redesign.**

**Crypto-forward jurisdiction recommendation**:

- **UAE (VARA)**: Most viable. VARA's VASP framework permits privacy-enhanced services for institutional participants under enhanced due diligence. Key requirement: all users KYC'd at the off-chain MPC layer before any deposit address is issued; KYC records held by a UAE-registered VARA-authorised entity.
- **Switzerland (DLT Act 2021 + FINMA)**: Viable for the operating entity under the DLT trading facility framework. Requires AMLA compliance (Swiss AML Act, 1997, updated 2021), full participant KYC, and the internal ledger accessible to FINMA on demand — the Auditor Key maps reasonably well here.
- **Cayman Islands**: Possible but weakening — VASP Act (2020) provides less institutional credibility than UAE/Switzerland.

**Non-negotiable redesign requirements** (regardless of jurisdiction):
1. **KYC-gated deposit address issuance** — no deposit address issued without verified identity at the MPC layer (affects US 1.1 — currently has no identity verification step)
2. **Sanctions screening** on all addresses at deposit address issuance and at withdrawal destination before any FROST signing
3. **Transaction monitoring** on the internal logical ledger — pattern detection equivalent to a regulated exchange
4. **Travel Rule compliance mechanism** — either a trusted third-party solution or MPC-layer implementation passing originator/beneficiary data via encrypted channel

The Auditor Key (US 5.1) must be expanded to support real-time MLRO access, not just post-hoc compliance audit.

**On Q2 — Prior Document**: If an existing architecture document exists, Compliance must review it before Step 2. Any prior design decisions embedding privacy mechanisms without compliance architecture are technical debt that will cause DA to block.

**Closing assessment**: **Crypto-Forward Jurisdiction Structuring Recommended** — specifically UAE (VARA) or Switzerland (FINMA/DLT Act) as operating entity anchor. U.S. operations explicitly excluded until a formal legal opinion on money transmission and sanctions exposure is obtained.

---

### Synthesis — Pre-Step 2 Resolutions

| Open Question | Resolution | Status |
|---|---|---|
| **Revenue model** | Basis points on settled auction volume + minimum floor fee per auction. TVL-based and subscription models ruled out. | Resolved — carry into Step 2.3 |
| **Jurisdiction** | UAE (VARA) or Switzerland as operating entity anchor. U.S. explicitly excluded at MVP. This is a design constraint, not a choice. | Resolved in principle — formal legal opinion required before Step 4 |
| **Prior document (Epic 3)** | Must be surfaced before Step 2. DeFi Expert and Compliance both need to review if architecture decisions are embedded. | **Outstanding — awaiting team response** |
| **Bidder discovery mechanism** | Flagged as structural gap by DeFi Expert. Must be addressed in the Problem Statement — "private Dutch Auction with undiscoverable pool" ≠ "private Dutch Auction with pre-approved bidder registry." | **Outstanding — team must state hypothesis** |

**Step 2 is gated on**: (1) Prior document clarification from team, (2) Bidder discovery mechanism hypothesis stated by team.

---

## Step 1 — Ad-Hoc Persona Input: Tech Lead Review (Pre-Step 2)

**Date**: 2026-03-03
**Trigger**: Tech Lead asked to review open questions and surface technical feasibility flags before Step 2
**Participating personas**: Tech Lead (ad-hoc)

---

### Tech Lead

I have four things to say, in order of severity.

**1. The 3-month constraint is at severe risk — and the team needs to understand why before Step 2 commits to it**

This is not a web2 product with a blockchain wrapper. This is a distributed systems infrastructure product with four distinct hard problems running in parallel:

- **MPC cluster orchestration** — managing thousands of key shares across Acurast nodes, with liveness guarantees and fault tolerance. This is not a library you drop in.
- **FROST threshold signing** — FROST is cryptographically mature but tooling on EVM/Etherlink is not a known quantity. I need to confirm: is there an existing audited FROST implementation for Etherlink, or does this require a custom implementation? If the latter, this is a 6–8 week spike *before* any product work starts.
- **Simultaneous address monitoring at scale** — US 1.3 says "monitor thousands of generated deposit addresses simultaneously." On Etherlink, this means running a persistent chain-watching service that correlates incoming transactions to internal user mappings, with sub-finality latency. This is an infrastructure problem, not a feature. How many addresses at POC — 100 or 100,000? These are different systems.
- **Acurast confidential compute integration** — I need to know whether Acurast's TEE/MPC layer is production-stable with documented SLAs, or whether we're building on a moving target. If Acurast ships a breaking change in month 2 of the build, we have no recourse. What are the service guarantees?

Any one of these is a legitimate 3-month project for a focused team. We're describing all four simultaneously. The POC scope (Step 8) will need to pick exactly one to validate, not build the whole system. The team should understand this now, not at Step 8.

**2. The "unlinked withdrawal" is the most complex piece of the system, and it's being understated**

US 4.2 says the MPC must "generate valid signatures for any of the managed deposit addresses using distributed key shares." This means the system must maintain signing capability for every address it has ever issued — potentially thousands — across the entire lifecycle of the system. Key rotation, liveness during node failures, and the cryptographic guarantees around FROST require that a threshold of nodes (e.g. 3-of-5) remain available at withdrawal time. What happens when a user requests a withdrawal and the required threshold of Acurast nodes is temporarily unavailable? This is not an edge case — it's the normal failure mode for distributed systems. The user story has no error handling for this.

This also has a security audit implication: any contract or off-chain system that holds signing authority over user funds — even indirectly via MPC key shares — requires a third-party security audit before any real value is involved. This audit needs to be scoped and contracted before Step 4, not discovered at Step 7.

**3. Q2 (prior document) is a technical dependency, not just a PM question**

If Epic 3 ("the auction logic") was designed elsewhere, it almost certainly contains state management decisions — how the internal ledger is structured, how auction settlement is recorded, how clearing prices are calculated. These are not cosmetic. If that document specifies a data model or settlement mechanism, changing it in Step 7 means replanning the auction logic from scratch. I need to see it before the Problem Statement commits to specific auction mechanics.

**4. On Q1 (revenue model) — one technical note**

Basis-point fees on settled volume is the right model from a product perspective, but it creates a metering dependency: the system must reliably calculate notional USD value of tokens at clearing price. For illiquid or newly launched tokens (the exact tokens most likely to use this system), reliable price data may not exist. If we're settling a Dutch Auction for a token with no Chainlink feed and thin DEX liquidity, how do we calculate the fee? This is not a blocker — it can be designed around (e.g. fees denominated in the token itself, or a flat fee structure for tokens without reliable price feeds) — but it must be answered in the revenue model spec, not left implicit.

**Spikes required before Step 4:**
1. FROST on Etherlink — existing implementation audit, or custom build scoping
2. Acurast MPC SLA confirmation — what are the liveness guarantees and what is the escalation path for node failures
3. Address monitoring infrastructure — confirm the indexing approach (native RPC polling, third-party indexer, custom Etherlink light client) and its latency/reliability profile at target scale

**Verdict**: **Conditional** — technically viable in principle, but the 3-month constraint cannot be confirmed until the three spikes above are answered. Recommending these spikes be scoped as part of the Step 2.5 demand validation window (or run in parallel) so they don't block the build clock start.

---

### Updated Synthesis — Pre-Step 2 Resolutions

| Open Question | Resolution | Status |
|---|---|---|
| **Revenue model** | Basis points on settled auction volume + minimum floor fee. Note: fee denominator (USD vs token) must be specified for illiquid tokens — Tech Lead flags this as unresolved. | Partially resolved — fee mechanism needs illiquid-token handling |
| **Jurisdiction** | UAE (VARA) or Switzerland as operating entity anchor. U.S. explicitly excluded at MVP. | Resolved in principle — formal legal opinion required before Step 4 |
| **Prior document (Epic 3)** | Must be surfaced before Step 2. CPO, PM, DeFi Expert, Compliance, and Tech Lead all need to review it. | **Outstanding — awaiting team response** |
| **Bidder discovery mechanism** | Must be addressed in the Problem Statement. | **Outstanding — team must state hypothesis** |
| **FROST on Etherlink** | Unknown — existing implementation vs. custom build is a 6–8 week scope difference. | **Outstanding — spike required** |
| **Acurast MPC SLAs** | Unknown — service guarantees and node failure handling unconfirmed. | **Outstanding — spike required** |
| **Address monitoring scale** | Unknown — POC target (100 vs 100,000 addresses) determines infrastructure approach. | **Outstanding — team must state POC scope** |

**Step 2 is now gated on**: (1) Prior document clarification, (2) Bidder discovery hypothesis, (3) POC address monitoring scale target. The three technical spikes (FROST, Acurast SLAs, indexing approach) should be initiated in parallel with Steps 2–2.7 so they don't delay the build clock.

---

## Step 1 — Tech Lead: Alternative Architecture Assessment

**Date**: 2026-03-03
**Trigger**: Team asked Tech Lead to evaluate alternative architectures before Step 2 commits to the Acurast MPC + FROST approach

---

### Tech Lead

The proposed architecture is: **Acurast MPC cluster + FROST threshold signing + off-chain logical ledger + Etherlink EOA deposit addresses**. Before the Problem Statement locks in this approach, here are the alternatives — scored honestly against the 3-month constraint and our in-house capabilities.

---

#### The decomposed problem

The architecture is actually solving four separable problems. Each has different solutions:

| Problem | What it needs |
|---|---|
| **Deposit obfuscation** | Unlink wallet → pool at ingress |
| **Confidential compute** | Run auction logic without leaking state |
| **Signing authority** | Control EOA private keys without a single custodian |
| **Withdrawal unlinking** | Unlink pool → wallet at egress |

Different alternative architectures handle these differently. Don't assume they must all be solved by the same component.

---

#### Alternative 1: Single TEE (Intel SGX / AWS Nitro Enclaves) instead of MPC

**What changes**: Replace the Acurast MPC cluster with a single trusted hardware enclave — AWS Nitro, Azure Confidential Computing, or a bare-metal SGX host. The enclave holds the master key and runs the auction logic. Remote attestation lets users verify the code running inside the enclave without seeing its state.

**What stays the same**: Logical Vault deposit address pattern, off-chain ledger, Etherlink settlement.

**Advantages**:
- Dramatically simpler to build — existing SDKs (Gramine, EGo for Go, Fortanix for Rust), no threshold cryptography required
- Remote attestation is a mature, auditable primitive — auditors can verify the enclave is running the claimed code
- Eliminates the FROST implementation risk entirely
- 3-month POC is genuinely achievable on this stack

**Disadvantages**:
- **Single point of failure** — if the enclave host is compromised, all key material is at risk. This is a meaningful counterparty risk for institutional users.
- **Hardware vulnerability history** — SGX has a documented record of speculative execution attacks (Plundervolt, SGAxe, etc.). These are patched but they erode trust.
- **Vendor lock-in** — AWS Nitro or Azure CC makes the operator dependent on a cloud provider with their own access policies.
- **Not "trustless"** — the privacy model is "trust the enclave operator not to tamper with the hardware," not "trust the cryptography." Institutional users with sophisticated security teams will notice this distinction.

**Verdict on 3-month fit**: Strong. This is buildable in 3 months by the current team. The audit scope is smaller and better-understood than MPC/FROST. The tradeoff is a weaker trust model.

---

#### Alternative 2: Managed MPC-as-a-Service (Lit Protocol, Nillion, Silence Laboratories)

**What changes**: Instead of building on Acurast from scratch, use an existing MPC key management service. Lit Protocol specifically does: threshold key management, conditional signing logic, access control policies, and has EVM support.

**What stays the same**: Logical Vault pattern, auction logic (can still run inside Lit's network or separately), Etherlink settlement.

**Advantages**:
- Existing production deployment, existing security reviews, existing SLAs
- Eliminates the "build FROST on Etherlink from scratch" risk — Lit handles the threshold signing; we write the policy logic
- Lit's PKP (Programmable Key Pairs) design maps well to the "sign from any managed address" requirement in US 4.2
- Faster to POC — focus engineering effort on the product logic, not the cryptographic primitives

**Disadvantages**:
- **Dependency on a third-party protocol** — if Lit's network has downtime, our product has downtime. Their governance and upgrade decisions affect our product.
- **Lit is not Acurast** — if the brief implies an existing Acurast partnership or ecosystem relationship, substituting Lit removes that strategic context. This needs a business decision, not just a technical one.
- **Audit complexity shifts** — we no longer own the full security model; the audit must cover Lit's network as a dependency. This is manageable but must be explicit.
- **Cost model** — Lit charges per signing operation. At scale, this needs to be modelled against the revenue model.

**Verdict on 3-month fit**: Strong. Reduces the hardest technical risks while keeping the privacy architecture intact. Best choice if there is no hard dependency on Acurast specifically.

---

#### Alternative 3: Hybrid — TEE for auction compute + MPC only for key management

**What changes**: Split the two hardest problems. Use a TEE (AWS Nitro or similar) for the computationally intensive auction logic — price curve calculation, bid matching, settlement. Use a lighter MPC (Lit, or a small Shamir Secret Sharing setup) only for the signing keys. Each component solves a narrower problem, which makes both more auditable.

**What stays the same**: Logical Vault pattern, off-chain ledger, Etherlink settlement.

**Advantages**:
- TEE + MPC hybrid is closer to the industry standard for institutional custody products (e.g. Fireblocks' architecture)
- Separating compute from key management means a TEE compromise doesn't expose key material, and a key management failure doesn't compromise auction state
- More auditable in pieces than the monolithic Acurast design

**Disadvantages**:
- Two infrastructure dependencies instead of one — more integration surface area
- Higher complexity at POC stage; not recommended for a first validation

**Verdict on 3-month fit**: Not for POC — too much surface area. Worth considering for production architecture after POC validates the concept.

---

#### Alternative 4: Privacy-preserving L1 bridge (Oasis Sapphire, Secret Network)

**What changes**: Move the auction logic off Etherlink entirely to a privacy-preserving EVM-compatible chain (Oasis Sapphire is the closest — it's EVM-compatible with TEE-backed confidential state). Settlement only happens on Etherlink. Deposit/withdrawal obfuscation still applies.

**Advantages**:
- Confidential smart contract state is a protocol-level guarantee on Sapphire — no separate MPC layer needed for keeping auction logic private
- EVM-compatible: existing Solidity skills apply
- Oasis has an existing audit history and production deployments

**Disadvantages**:
- **Cross-chain bridge is a new attack vector** — any bridge between Sapphire and Etherlink introduces exploit risk. This is a serious concern for a custody product.
- **Etherlink-specific strategic value is diluted** — if the core logic runs on Sapphire, the Etherlink ecosystem relationship matters less
- **Two-chain UX complexity** — users, auditors, and regulators now need to reason about two chains
- **Not a 3-month scope** — cross-chain bridge integration + audit is a significant additional workload

**Verdict on 3-month fit**: No. Bridge risk + two-chain complexity adds too much scope. Deprioritise.

---

#### Alternative 5: POC-scoped minimal architecture (strong recommendation)

This is not a permanent architecture — it's a POC-scoped design that tests exactly one core assumption before committing to the full system.

**The core assumption worth testing at POC**: "The invisible deposit/withdrawal UX — where deposits and withdrawals look like unrelated EOA transfers to on-chain observers — is a meaningful privacy improvement that users value enough to pay for."

**What to build for POC only**:
- A single TEE instance (AWS Nitro) that generates EOA deposit addresses, monitors them, maintains a simple off-chain balance ledger, and signs withdrawals to unlinked output addresses
- No auction logic at POC — just the ingress/egress privacy mechanics
- 5–10 test users, not thousands of addresses
- Hardcoded threshold signing (2-of-3 Shamir, not full FROST) — enough to validate the concept, disposable before production

**What this tests**: Does the privacy model work on-chain? Do users actually experience the deposit as "invisible" to observers? Is the latency between deposit and internal credit acceptable? Are there UX blockers we haven't anticipated?

**What this does NOT test**: Auction logic, bidder discovery, scale, or the full compliance model. Those are Step 3–8 problems.

**Why this matters**: The hardest part of this product to validate is not the MPC architecture — it's whether there are enough users with the specific problem (large token positions, need for on-chain execution privacy) to justify building the full system. A minimal privacy-ingress/egress POC answers that question cheaply. If nobody values the invisible deposit, the auction is irrelevant.

**Verdict on 3-month fit**: This is the only scoping that makes the 3-month constraint realistic. Everything else is a production system, not a POC.

---

### Architecture Recommendation Summary

| Architecture | 3-month fit | Trust model | Key risk | Recommended for |
|---|---|---|---|---|
| Acurast MPC + FROST (proposed) | Unlikely without spikes resolving | Cryptographic (strong) | FROST tooling maturity, Acurast SLAs | Production — if spikes pass |
| Single TEE (AWS Nitro) | Yes | Hardware attestation (moderate) | Single point of failure | POC, or production if institutional trust bar allows |
| Lit Protocol MPC-as-a-service | Yes | Cryptographic (strong) | Third-party dependency | POC or production if no Acurast requirement |
| TEE + MPC hybrid | No (POC) | Strongest | Integration complexity | Production v2 |
| Oasis Sapphire bridge | No | Protocol-level | Cross-chain bridge risk | Deprioritise |
| Minimal POC (TEE, ingress/egress only) | Yes | Hardware attestation | Scope discipline | **POC — recommended** |

**Bottom line**: The proposed Acurast MPC + FROST architecture is the right production target if the spikes validate. For the POC, the team should use a single TEE or Lit Protocol for the signing layer, scope to ingress/egress privacy only (no auction logic), and treat the full MPC/FROST design as the Step 7 tech spec target once demand is validated.

The POC question should be: *"Does the invisible deposit/withdrawal UX create enough user value to justify building the full auction system?"* — not *"Does the full auction system work?"*

---

## Step 1 — Research Note: ERC-5564 Stealth Addresses Comparison

**Date**: 2026-03-03
**Trigger**: Team asked whether the proposal resembles ERC-5564 and what to consider if so

---

### Finding

The invisible deposit pattern (Epics 1 & 2 — US 1.1, US 1.2) is functionally similar to ERC-5564 (Stealth Addresses). Both generate unique one-time EOA deposit addresses, make on-chain transfers appear as unrelated EOA transfers, and avoid interaction with any known shared contract. Umbra Protocol is the main ERC-5564 production implementation and is a direct line-item competitor for the ingress UX.

**The comparison is meaningful but the products are architecturally incompatible at the custody level.**

| Dimension | ERC-5564 / Umbra | Confidential Vaults |
|---|---|---|
| **Who owns the deposit address key** | Recipient — derived from their own spending key (ECDH) | MPC cluster — user never holds the key |
| **On-chain footprint** | Ephemeral public key posted to calldata per transfer (scannable) | Zero — bare EOA transfer only |
| **Egress / withdrawal** | Unsolved — spending is a visible on-chain act | Solved — FROST signing from arbitrary unlinked address |
| **Pooling** | No pool — each stealth address belongs to one recipient | Logical pool — MPC manages shared ledger across users |
| **Confidential compute** | None — address primitive only | Full auction logic in confidential compute |
| **Compliance access** | No mechanism | Auditor Key (to be expanded to real-time oracle) |

### Why they can't be merged

ERC-5564 requires the recipient to own the deposit address (key derived from their spending key). Confidential Vaults requires the MPC to own all deposit addresses so it can execute FROST signing for withdrawal unlinking. These custody models are mutually exclusive. The ingress layer cannot simply use ERC-5564 mechanics.

One piece worth investigating in the address monitoring spike: ERC-5564 uses an announcement log (ephemeral pubkey in calldata) so the recipient can scan for transfers rather than watching addresses directly. This is an alternative approach to US 1.3's "monitor thousands of addresses simultaneously" — worth evaluating as part of the indexing approach spike, noting the tradeoff (announcement creates an on-chain data trail the current design avoids).

### Regulatory implication

ERC-5564/Umbra operates with lower regulatory attention than Tornado Cash specifically because there is no pool and the recipient owns their address. Confidential Vaults is a pool — MPC-controlled custody + withdrawal unlinking = mixing in AML terms, regardless of how the ingress looks. The product cannot use "it's like Umbra" as a regulatory framing. The compliance architecture already logged (KYC gating, sanctions screening, transaction monitoring, Travel Rule) applies precisely because of the pooled custody model.

### Competitive implication

Umbra/ERC-5564 should appear in the Step 2.3 competitive landscape. The wedge argument is: Umbra solves ingress privacy for individual transfers; it does not solve egress unlinking, does not support confidential multi-party auction execution, and provides no compliance auditor mechanism.

**Critical demand validation risk**: The POC (scoped to ingress/egress only per Tech Lead recommendation) will look indistinguishable from Umbra to an outside observer during validation. Step 2.5 demand validation must test the *auction* value proposition — not just the privacy deposit — otherwise the team risks validating a market Umbra already serves.

### Impact on pipeline artifacts

| Artifact | Update needed |
|---|---|
| `01-idea-brief.md` — Product Shape Disambiguation | Add ERC-5564 stealth addresses as an explicit row — it is a real considered alternative for the ingress layer |
| `02-problem-statement.md` (Step 2) | Competitive context must reference Umbra; problem statement must be framed around the *auction* problem, not just the privacy deposit |
| `02.3-quick-business-case.md` (Step 2.3) | Add Umbra to competitive landscape; wedge argument must explicitly differentiate |
| Address monitoring spike | Evaluate ERC-5564 announcement-log scanning as alternative to watch-N-addresses approach |

---
