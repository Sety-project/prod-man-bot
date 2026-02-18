# Idea Brief

> **Pipeline**: Step 1 of 9
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.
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

**Rough alignment with company vision**: Medium — not core blockchain/DeFi, but connects to RegTech (noted as "also viable"), leverages AI expertise, and the beachhead market is crypto companies where we have relationships.
**Rough alignment with ICP**: Medium — new segment (B2B compliance SaaS), but crypto/blockchain companies as beachhead connects to existing relationships.
**New capability required**: No — full-stack web (deep), AI/technology (expert access), and regulatory/compliance (resource access) are all in-house. Browser extension development is standard web engineering.
**Estimated complexity**: Medium — existing Quimby codebase provides acceleration, but browser extension cross-platform compatibility and multi-tenant rule management add complexity.

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly.

---

_Project slug_: `inline-compliance-checker`
_Created_: 2026-02-18
