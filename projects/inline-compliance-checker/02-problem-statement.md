---
title: Problem Statement
---

# Problem Statement

> **Pipeline**: Step 2 of 9\
> **Purpose**: Define the problem precisely and validate it's worth solving.\
> **Debate required**: Devil's Advocate (first), CPO, PM, UX (Tech Lead optional)

---

## The Problem

**Problem statement** (one sentence, precise):
> Communications and marketing staff at crypto and blockchain companies spend hours per week waiting for compliance review of written content (tweets, blog posts, press releases, investor updates), because the compliance team manually reviews every piece against a growing set of regulatory and brand rules — a process that is slow, inconsistent, unscalable, and creates real legal and financial risk when bypassed or when violations slip through.

**Affected user**:
- **Primary user (writer)**: A communications or marketing manager at a crypto/blockchain company (50–500 employees) who produces 10–30 pieces of written content per week across email, social media, blog, and investor communications. They currently send each piece to the compliance team via email or Slack, wait 1–3 days for feedback, revise, and resubmit. They are under pressure to publish quickly but cannot skip compliance review without personal and organisational risk.
- **Primary buyer (compliance)**: The head of compliance or legal at the same organisation, who manages 1–3 compliance reviewers who manually check all outbound communications against a set of regulatory rules (securities disclaimers, prohibited claims, jurisdiction-specific language requirements). They are overwhelmed by volume and aware that consistency is slipping.

**Frequency**: Daily. Writers produce content daily; compliance reviews are a daily queue. The bottleneck is constant, not episodic.

**Severity**: High.
- **Time cost**: 1–3 day delay per piece of content. At 10–30 pieces/week, the compliance team is spending 15–25 hours/week on review.
- **Inconsistency cost**: Different reviewers flag different things. No single source of truth for rule application.
- **Risk cost**: Violations that slip through can trigger regulatory action. MiCA fines reach 12.5% of turnover; SEC fines up to $1M per violation for companies; the FCA took its first crypto marketing enforcement action in Feb 2026 against an offshore platform. A single poorly worded press release in crypto can move token price and attract regulator attention. The penalty environment is tightening in EU/UK even as US enforcement softens.
- **Bypass cost**: When the process is too slow, teams skip review. This is the worst outcome — unreviewed content in a regulated space.

---

## Evidence

> Rate your confidence in each: **Validated** (direct user evidence) / **Assumed** (team belief) / **Unknown** (needs research)

| Evidence point | Confidence | Source |
|---|---|---|
| Compliance review is a bottleneck at crypto companies | **Validated** | Internal experience — Quimby was built specifically to solve this at a Tezos-affiliated organisation |
| Writers copy-paste to external tools or skip review when friction is high | **Validated** | Observed behaviour during Quimby development; the web app exists because the manual loop was broken |
| Content volume is growing faster than compliance headcount | **Assumed** | Industry pattern — social/content output increases, compliance teams stay small. Needs external validation |
| Organisations would pay for automated compliance checking | **Assumed** | Logical inference from pain severity, but no external willingness-to-pay data yet |
| Inline checking (at point of writing) is meaningfully better than a separate web app | **Validated** | Quimby's own adoption data — the web app requires copy-paste, which creates friction and reduces usage |
| AI accuracy is sufficient for compliance rule checking | **Validated (partial)** | Quimby uses GPT-4.1 against structured rules and returns usable results. Accuracy against Tezos rules is functional but not formally measured with precision/recall metrics |
| Regulatory compliance burden on crypto comms is real and growing | **Validated** | MiCA full enforcement July 2026 (fines up to 12.5% turnover); FCA first crypto marketing enforcement Feb 2026; VARA mandatory frameworks; SEC marketing rules still apply despite softened enforcement. Offshore doesn't mean unregulated — extraterritorial reach applies. |
| No direct competitor serves this niche | **Validated** | Competitive landscape scan (Feb 2026): 9 tools analysed. No tool offers inline browser extension compliance checking for crypto. Closest: Norm AI (in-document, enterprise-only), Grammarly (inline, not compliance-grade). |

**Research gaps** (what we need to learn before high confidence):
- [ ] External validation: Do compliance teams at other crypto/blockchain companies confirm this bottleneck and its severity?
- [ ] Willingness to pay: Would compliance heads pay $20–40/seat/month for this? What's the budget holder and approval process?
- [ ] Accuracy baseline: What is Quimby's current false positive/negative rate against Tezos rules? What rate would be acceptable to compliance teams?
- [x] ~~Competitive landscape~~: Resolved — see [demand-validation.md Task 3](actions/demand-validation.md). No direct competitor doing inline browser extension compliance checking for crypto.
- [x] ~~Regulatory landscape~~: Resolved — EU/MiCA tightening (July 2026 deadline), UK/FCA actively enforcing crypto marketing rules, US softened but marketing rules still apply. Beachhead weighted toward EU/UK-regulated entities.

---

## Root Cause Analysis

Why does this problem exist?

- **Surface**: Writers wait days for compliance feedback. Content is delayed. Sometimes compliance is skipped.
- **Underlying**: Compliance review is a manual, human process. Every piece of content must be read by a person who holds the rules in their head. This process is serial (one reviewer, one document at a time), inconsistent (different reviewers, different interpretations), and doesn't scale with content volume.
- **Root**: Compliance rules exist as institutional knowledge in people's heads and in static documents — they are not encoded in a machine-executable format that can be applied automatically and consistently. The review happens in a separate workflow (email/Slack) rather than at the point of writing, which adds friction and delay.

---

## Problem Scope

**In scope**: Automated, AI-powered checking of written text against organisation-defined compliance rules, delivered at the point of writing (browser extension), with violation highlighting, explanations, suggested fixes, and a publishability verdict.

**Out of scope**:
- Full replacement of human compliance review (this is a first-pass tool, not a legal sign-off)
- Compliance rule creation consulting (we provide the tool; the compliance team defines their own rules)
- Monitoring/surveillance of all communications (we check text the writer actively submits, not passive scanning)
- Archival and e-discovery (adjacent market but different product category — Smarsh/Global Relay territory)
- Non-text content (images, video, audio compliance)

**Adjacent problems we're aware of but ignoring**:
- Policy management and version control (which version of the rules was in effect when?)
- Training and onboarding of new compliance staff
- Regulatory change tracking (new rules from regulators that need to be added)
- Cross-channel consistency (same messaging across all platforms)

---

## Hypothesis

If we solve this problem, we expect:

- **User outcome**: Writers get compliance feedback in seconds instead of days. They fix issues before sending, reducing revision cycles. Content velocity increases without increasing compliance risk. Writers stop skipping compliance review because the friction is near zero.
- **Business outcome**: Recurring SaaS subscription revenue at $20–40/user/month. Target: 5–10 paying organisations within 3 months of launch. High gross margin (>90%) — costs are AI API calls and infrastructure, no human delivery. Strong retention due to configured rule sets and audit trail history.
- **Falsification**: The hypothesis is wrong if:
  - Compliance teams do not trust AI-assisted checking enough to use it as a first pass (they still manually review everything, making the tool redundant)
  - AI accuracy is too low — false positives annoy writers into ignoring the tool, or false negatives create false confidence
  - Crypto/blockchain companies don't have enough content volume to justify the cost ($20–40/user/month × team size must be less than the cost of the compliance bottleneck)
  - The browser extension is technically unreliable across target platforms (Gmail, Outlook) and breaks frequently
  - Platform-native AI (Copilot in Outlook M365, Gemini in Gmail) ships compliance rule checking as a native feature before we establish rule library depth and customer audit trail lock-in — removing the primary form factor advantage of the extension

---

## Addressing Step 1 Conditions

### 1. Target user (narrowed)
Beachhead: Communications and marketing staff at crypto/blockchain companies (50–500 employees) that operate in or target users in regulated jurisdictions — specifically EU (MiCA), UK (FCA), UAE (VARA), or US (SEC/FINRA). These organisations face real and increasing compliance pressure on outbound communications and produce high volumes of written content. Our existing network (Tezos ecosystem, DEX partners) provides warm access.

**Why these jurisdictions, not "all crypto"**: The US has softened enforcement significantly since early 2025 (89+ cases dropped, Coinbase/Kraken dismissed, pro-innovation SEC chair). But EU/MiCA is tightening toward full enforcement by July 2026 with fines up to 12.5% of turnover. The UK FCA took its first crypto marketing enforcement action in February 2026 against an offshore platform. Dubai/VARA now requires mandatory AML/CFT frameworks. The compliance burden on communications is growing in EU/UK/UAE even as it eases in the US. Our beachhead should weight toward EU/UK-regulated or EU/UK-targeting crypto companies, where the pain is sharpest and increasing.

**Offshore migration does not kill the ICP**: Companies that moved to Dubai, Cayman, or Singapore still face compliance obligations in those jurisdictions (VARA, CARF reporting, MAS frameworks). More importantly, extraterritorial reach means any company targeting EU or UK users must comply with MiCA/FCA rules regardless of where they're incorporated. The FCA explicitly considers English-language websites, GBP acceptance, and UK user counts when asserting jurisdiction. Our target is not "all crypto companies" — it's companies that have a compliance function because they've chosen to operate within a regulatory framework.

### 2. Data handling position
**Cloud processing with explicit data controls.** Text is sent to our backend API for AI analysis (not directly to OpenAI — we proxy and control). We offer: no text retention after check completion (process-and-discard), DPA (Data Processing Agreement) for enterprise customers, and SOC2 compliance as a roadmap item. For the POC, we document the data flow transparently and offer a self-hosted option as a future tier.

**Updated based on regulatory landscape research**: Given that the beachhead is weighted toward EU/UK-regulated entities, **EU-hosted processing should be a launch requirement, not a roadmap item.** MiCA-regulated CASPs face data residency obligations, and sending compliance-sensitive text to a US-hosted API is a non-starter for EU-regulated entities. Architectural decision: the backend must be deployable to EU infrastructure from day one. This elevates the DA's data residency constraint from "decide before tech spec" to "design constraint for MVP."

### 3. Defensibility hypothesis
Three angles beyond "we have Quimby":
- **Vertical depth**: Pre-built compliance rule libraries for crypto/blockchain — MiCA communication requirements, FCA crypto promotion rules (including mandatory risk warnings and cooling-off period language), SEC marketing rules for crypto, VARA disclosure requirements. No existing compliance tool has crypto-specific rule sets covering multiple jurisdictions. This is the strongest beachhead differentiator.
- **Audit trail as compliance infrastructure**: The record of "this text was checked against these rules at this time" becomes embedded in the organisation's compliance posture. With MiCA enforcement carrying fines up to 12.5% of turnover and the FCA actively pursuing crypto marketing violations, a defensible audit trail has direct financial value. Switching costs increase over time.
- **Network effects (longer term)**: Anonymised rule patterns across customers improve the AI's accuracy. Shared rule templates for common regulatory frameworks (e.g. a "MiCA communications starter pack") create community value. Speculative — don't rely on this for beachhead.

### 4. GTM sketch
- **Channel**: Direct outreach to compliance/legal leads at crypto companies in our existing network (Tezos ecosystem, DEX partners, wallet partners). Founder-led sales for first 10 customers.
- **Motion**: Free trial (14 days) → team onboarding with compliance rules → paid subscription. No enterprise sales team needed at beachhead — these are 50–500 person companies with fast procurement.
- **Expansion**: After beachhead, expand to adjacent regulated industries (fintech, public companies) via content marketing, compliance community events, and partnerships with compliance consultancies.

### 5. Audit trail scope
**Core to MVP.** The audit trail is the buyer's (compliance head's) primary value — "prove that content was checked." The writer gets inline checking; the buyer gets the audit record. Both must be present at launch.

### 6. Embedded knowledge model (added in revalidation, 2026-02-25)

The revalidation debate (DA AI displacement risk check) requires the team to articulate where value is embedded — beyond features. This is the answer.

**The embedded knowledge is the crypto compliance rule library — but only if it is built and maintained as Version B, not Version A:**

- **Version A (data entry — not a moat)**: Summaries of regulation text structured as rules. Any team with regulatory knowledge can produce this by reading MiCA, the FCA handbook, VARA guidance, and SEC marketing rules. Fast to build, fast to replicate.
- **Version B (embedded knowledge — the actual commitment)**: Rules that encode enforcement-informed interpretation — what regulators have actually penalised, not just what the text says — plus jurisdictional edge cases, safe harbour language derived from case precedent, and continuous updates as regulatory guidance evolves post-enforcement. This takes genuine compliance expertise to build and becomes more accurate and complete over time as enforcement patterns emerge. It cannot be shortcut by reading the same regulation text, and it accumulates value as MiCA enforcement cycles reveal how regulators interpret ambiguous requirements in practice.

**The rule maintenance model (Version B commitment):**
- Regulatory monitoring: track published guidance, enforcement actions, and consultation papers from EBA, ESMA (MiCA), FCA, VARA, and SEC on an ongoing basis — at minimum monthly, with immediate response to enforcement events
- Accuracy feedback loop: flagged false positives and false negatives from users are reviewed and used to refine rules; edge cases reported by customers are encoded and shared across the rule library
- Expertise requirement: rule curation requires a compliance professional (in-house or retained) with working knowledge of crypto communications requirements — not just a developer reading regulation text

**Why the MiCA July 2026 enforcement deadline matters**: The first enforcement cycle will surface real-world regulatory interpretation of MiCA communication rules that is not in the regulation text. Being the team actively tracking and encoding that enforcement knowledge, continuously, is the durable differentiator. A competitor who starts in August 2026 cannot shortcut two years of enforcement observation.

**18-month risk**: If Microsoft Copilot or Google Gemini adds native compliance rule checking before we establish the rule library and audit trail lock-in, the browser extension form factor loses its advantage. The defence is rule depth and customer audit trail switching costs — both require building, not waiting. This is a time-sensitive window, not a durable position by default.

### 7. Compliance launch constraints (added in revalidation, 2026-02-25)

Compliance persona review confirms the product is not itself a regulated financial product. Four conditions must be met at launch — not deferred:

1. **ToS disclaimer**: Terms of service must explicitly state that the tool assists the writer but does not constitute compliance sign-off; regulatory responsibility remains entirely with the customer organisation. This is non-negotiable for EU/UK regulated entity customers.
2. **EU AI Act documentation**: Under Regulation (EU) 2024/1689, the product should be documented as a limited-risk AI system (writing assistance, human oversight required, not autonomous decision-making). System limitations and the requirement for human review must be visible in the product UI and terms — not buried in the EULA.
3. **DPA at launch**: All EU and UK customers require a Data Processing Agreement under GDPR (Regulation (EU) 2016/679). Process-and-discard architecture (no text retention after check completion) is the required default.
4. **EU-hosted processing**: Confirmed as a launch constraint for EU/UK customers (not a roadmap item). This was previously acknowledged — this entry confirms the constraint is hardened, not softened.

---

## Debate Record

_Populated during Step 2 debate — see `debate-log.md`_

**Original debate (2026-02-18):**

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | Platform dependency, data residency, liability disclaimer, AI provider ToS |
| CPO | Support | Validate willingness to pay in Step 2.5 |
| PM | Support | Accuracy baseline evaluation needed before/during demand validation |
| UX | Support | Include user interviews in demand validation; prioritise explanation quality |

**Revalidation debate (2026-02-25) — DA AI displacement + Compliance backstop + CPO embedded knowledge:**

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | AI displacement risk — embedded knowledge argument must be made explicitly (rule maintenance model, Version B commitment); platform-native AI 18-month risk flagged; previous conditions (platform dependency, data residency, ToS, AI provider ToS) remain in force |
| Compliance | Conditional support | Four launch constraints confirmed (ToS disclaimer, EU AI Act documentation, DPA, EU hosting) — non-negotiable before first paying customer |
| CPO | Conditional support | Defensibility must be articulated as Version B rule maintenance / knowledge accumulation model; "we have the rules first" is a head start, not a position |
| PM | Support | Fifth falsification condition added (platform-native AI displacement); demand validation should probe whether value is in form factor or rule library |
| UX | Support | Accuracy quality as accumulated embedded knowledge — supports the Version B framing |

**Gate**: [x] Debate complete [x] Conditions met (embedded knowledge model written up in Section 6; Compliance constraints written up in Section 7) [x] Proceed to Step 2.5 approved
