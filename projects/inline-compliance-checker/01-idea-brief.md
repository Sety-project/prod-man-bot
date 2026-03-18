---
title: Idea Brief
---

# Idea Brief

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: Productise Quimby — an internal AI-powered compliance text checker — as a browser extension that reviews written content against configurable compliance rules inline, where the user is already writing.

**Restated for clarity**: Build a multi-tenant SaaS browser extension that lets compliance teams define rules (plain-language descriptions with examples), and lets writers in regulated organisations check any text they write — in Gmail, Outlook, CMS editors, or any web-based text field — against those rules in real time. The extension highlights violations inline, explains the rule, and offers one-click replacements. The compliance team gets an audit trail of checks performed.

---

## Initial Framing

### What problem might this solve?

Compliance review in regulated organisations is a manual, slow, inconsistent bottleneck. Writers produce content (emails, press releases, investor updates, social posts), send it to compliance for review, wait days for feedback, and iterate. This loop doesn't scale with content volume, creates inconsistency across reviewers, concentrates institutional knowledge in a few people, and generates real cost when violations slip through. When the friction is high enough, teams skip review entirely — which is the worst outcome.

### Who might this be for?

**Primary buyer**: Compliance officers / heads of compliance at regulated organisations (financial services, crypto/blockchain companies, legal firms, pharma, public companies) who need to enforce communication rules across their organisation.

**Primary user**: Writers — marketing, comms, investor relations, customer-facing staff — who produce content that must comply with regulatory or internal rules before publication.

This maps closest to a **new segment** not explicitly listed in `company/target-market.md` — B2B SaaS for compliance functions in regulated industries. However, it connects to **Segment 6 (B2B — Protocol / Ecosystem Partners)** in the sense that crypto/blockchain companies (our existing network) are a natural first beachhead. It also connects to the company's GovTech/RegTech alignment noted as "also viable if the idea is strong."

**Market entry mode**: **Mode B — Mature market, cannibalisation**. Compliance review is an established workflow. Incumbents (manual review, or enterprise tools like Global Relay, Smarsh, Proofpoint) are expensive, clunky, and designed for archival/surveillance — not for real-time writer assistance. The wedge is: real-time, inline, AI-powered checking that's fast to set up and costs a fraction of enterprise tools.

### What would success look like?

**For the user**: A writer composes an email in Gmail, and before sending, sees inline highlights flagging compliance issues — with explanations and one-click fixes. Review that used to take 48 hours happens in 2 seconds. They never have to leave their writing environment.

**For the compliance team**: Rules are defined once in a web dashboard. Every piece of checked content generates an audit record. Consistency improves because the same rules are applied identically every time. The compliance team's bottleneck shifts from reviewing every piece of content to managing and refining rules.

**For the company**: Recurring SaaS revenue (per-seat subscription). High gross margin (AI API costs are the main variable cost, no human delivery). Strong retention — once compliance rules are configured, switching costs are high.

### How might it create value?

- For the user: Eliminates the compliance review bottleneck (days to seconds), reduces anxiety about violations, removes context-switching friction (no copy-paste to external tool)
- For the company: Recurring subscription revenue, high margin (software + API costs only), strong lock-in via configured rule sets and audit history, leverages existing Quimby codebase as a head start

---

## Product Shape Disambiguation

**The underlying problem** (no product type, no solution):
> Writers at regulated organisations cannot get fast, consistent feedback on whether their content complies with regulatory and internal communication rules — creating a bottleneck that delays publishing, produces inconsistent outcomes across reviewers, concentrates institutional knowledge in a few people, and causes the review to be bypassed entirely when friction is high. The consequence of bypass is worse than the bottleneck: unreviewed content in a regulated space.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| **Browser extension** (chosen) | Injects into web-based text editors (Gmail, Outlook web, CMS) and checks content inline at the point of writing | The writer workflow is browser-based; friction reduction at the moment of writing is the primary value unlock; distribution via extension stores is acceptable | — (chosen) |
| **API / webhook integration** | Exposes a checking endpoint that compliance platforms, content tools, or custom internal workflows call | The buyer has technical resource and wants to embed checking into existing tooling; or the product is sold to platform vendors, not directly to end orgs | Requires buyer-side technical effort; no direct writer experience; harder to demo the value; delays time-to-value |
| **Email / messaging gateway** | Sits in front of outbound email or Slack and flags non-compliant content before send | The organisation wants passive enforcement rather than writer-assisted checking; compliance team has authority to gate sends | Higher organisational friction to deploy; writer experience is adversarial ("blocked") rather than assistive ("helped"); harder GTM |
| **Native platform plugin** (Outlook add-in, Gmail add-on) | Uses official platform extension APIs rather than DOM injection | Platform stability and IT procurement are non-negotiable requirements; enterprise accounts mandate approved plugins | Slower to build (separate SDK per platform); requires platform marketplace approval; reduces distribution speed for beachhead |

**Shape relationship**: Independent
> The browser extension and API/webhook shapes each have standalone value and could be separate products. The browser extension serves writers directly; the API serves platform buyers who want to embed checking into their own tooling. Neither depends on the other to deliver its core value proposition. The DA (Step 2) explicitly flagged the API shape as a viable pivot or parallel business if extension GTM stalls — confirming independence. **Phase 1**: browser extension (chosen for this run). **Parked**: API shape — credible path if institutional distribution becomes the priority or if an enterprise compliance platform partner wants to embed the rule-checking engine.

**Shape chosen for this pipeline run**: Browser extension — delivers inline checking at the exact point of writing, which is the validated insight from Quimby (copy-paste to a web app kills adoption). Fastest to market, no platform approval required for MVP, and the beachhead crypto companies are small enough that IT procurement is not a blocker. The rule engine and AI checking logic from Quimby carry over; the delivery mechanism is new.

**Analogy check**: "Productise Quimby" — the analogy holds for the AI checking logic, rule engine, and LLM integration layer. It misleads on delivery: Quimby is a web app with a form/textarea UI. A browser extension is a different security model (content scripts, manifest V3 restrictions), a different distribution mechanism (Chrome Web Store, IT whitelisting), and a different update cadence. The analogy risks treating the extension as "Quimby with a different front end" — it is not. The backend (rule storage, AI checking API, audit trail) is reused; the client layer is rebuilt from scratch and carries its own risks.

---

## Initial Assumptions

List the key assumptions embedded in this idea (do not validate them yet — that's Step 2):

1. **Regulated organisations experience compliance review as a painful bottleneck** — content volume is growing faster than compliance headcount, and the manual review loop is a recognised problem, not just a mild inconvenience.
2. **Writers will adopt a browser extension** — the friction reduction (inline vs. copy-paste-to-webapp) is significant enough to drive adoption. Writers won't resist "compliance surveillance" tooling.
3. **AI-powered rule checking is accurate enough to be useful** — GPT-4.1 (or equivalent) can reliably assess text against natural-language rules with low enough false positive/negative rates that users trust and rely on it.
4. **Compliance teams will trust AI-assisted review** — they'll accept AI checking as a first pass (not a full replacement for human review initially), and this is enough to deliver value.
5. **A browser extension can reliably inject into Gmail, Outlook Web, and other web-based editors** — the technical surface (content scripts, DOM manipulation) is stable enough across target platforms to deliver a consistent experience.
6. **The Quimby codebase provides meaningful acceleration** — the existing rule engine, API, and checking logic can be reused/adapted rather than rebuilt from scratch, saving significant build time.
7. **Organisations will pay per-seat subscription pricing** — the value (risk reduction + time savings) justifies SaaS pricing in the range of $15–50/user/month.
8. **Crypto/blockchain companies are a viable beachhead** — our existing network provides warm leads and these companies face real compliance pressure (Tezos communications rules are the existing use case).

---

## Open Questions Before Step 2

1. **What is the competitive landscape?** Grammarly Business has a compliance-adjacent play. Tools like Global Relay and Smarsh exist for financial services. Are there direct competitors doing inline AI compliance checking specifically? What's the differentiation?
2. **Platform ToS risk**: Do Gmail and Outlook web apps allow browser extensions to inject content and modify the DOM? Are there ToS restrictions that could break the product at any time? (This is critical — platform dependency is a category-level risk.)
3. **Accuracy threshold**: What false positive rate is acceptable to compliance teams? If the tool flags too many false positives, users ignore it. If it misses violations, the tool is worse than useless (false confidence).
4. **Data handling and privacy**: Checked text likely contains sensitive/confidential business communications. Where is it processed? Is it sent to OpenAI's API? What are the data residency and processing implications for regulated organisations?
5. **Regulatory status of the tool itself**: Is an AI compliance checker itself subject to regulation? If organisations rely on it and it misses a violation, who is liable?
6. **Starting vertical**: Should we start with crypto/blockchain compliance (where we have domain knowledge and network) or go broader from day one?
7. **Extension vs. API**: Is the browser extension the right form factor for the MVP, or should we start with an API/integration that compliance platforms can plug into?

---

## Strategic Signals

- **Rough alignment with company vision**: Medium — not core blockchain/DeFi, but connects to RegTech (noted as "also viable"), leverages AI expertise, and the beachhead market is crypto companies where we have relationships.
- **Rough alignment with ICP**: Medium — new segment (B2B compliance SaaS), but crypto/blockchain companies as beachhead connects to existing relationships.
- **New capability required**: No — full-stack web (deep), AI/technology (expert access), and regulatory/compliance (resource access) are all in-house. Browser extension development is standard web engineering.
- **Estimated complexity**: Medium — existing Quimby codebase provides acceleration, but browser extension cross-platform compatibility and multi-tenant rule management add complexity.
- **AI replication test**: Unclear — the browser extension + LLM checking layer is replicable in weeks by a competent dev with agentic tooling. The pre-built crypto regulatory rule libraries (MiCA, FCA, VARA, SEC) are the candidate embedded knowledge layer, but rule sets alone can also be copied. The question is whether the combination of regulatory accuracy, jurisdictional depth, and ongoing rule maintenance constitutes durable embedded knowledge — or just a head start.
- **Embedded knowledge signal**: Mixed — the delivery mechanism (browser extension, inline UI) and the checking logic are clearly features. The candidate embedded element is the crypto compliance rule libraries: encoded regulatory expertise across MiCA, FCA, SEC, VARA communication rules, including edge cases, safe harbour language, and jurisdiction-specific requirements. Whether this is genuinely embedded (takes time to accumulate, hard to replicate) or merely a data entry project (fast to copy) needs honest assessment.
- **18-month durability**: Uncertain — AI-native email clients (Copilot in Outlook, Gemini in Gmail) could add native compliance checking by 2027. The browser extension model may be disrupted if platform-native AI handles inline checking. The rule library depth may remain a differentiator if it is maintained ahead of regulatory change (MiCA full enforcement July 2026, ongoing FCA updates). Flag for DA at Step 2.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly. The "Unclear" AI replication test and "Uncertain" 18-month durability are flags for the Devil's Advocate.

---

_Project slug_: `inline-compliance-checker`
_Created_: 2026-02-18
