# Debate Log — Inline Compliance Checker

> Running record of all persona debates for this project.

---

## Debate: Idea Brief — Step 1

**Date**: 2026-02-18
**Participating personas**: CPO, PM

---

### CPO Perspective

This is an interesting idea with a clear pain point and a plausible business model — but I have several concerns about strategic fit and defensibility that need honest answers before I get excited.

**What I like**: The problem is real and well-articulated. Compliance review bottlenecks are a known pain in every regulated organisation. The "check where you write" insight is strong — Grammarly proved that inline assistance in the browser is a massive UX unlock. There's a clear buyer (compliance head) and user (writer), and they're different people with aligned incentives, which is healthy. The existing Quimby codebase gives us a genuine head start, and the per-seat SaaS model is the right shape for 100%+ margin.

**What concerns me**:

1. **Strategic fit is a stretch.** This is a RegTech B2B SaaS product. Our deep expertise is DeFi, blockchain, smart contracts, and trading infrastructure. We're good at building software, yes — but so is every other dev shop. The question isn't "can we build this?" — it's "do we have an unfair advantage?" The Quimby codebase is a head start, but not a moat. Any competent team with GPT-4 access can build the same thing in weeks.

2. **Defensibility is thin.** AI-powered text checking against rules is a commodity capability. Grammarly could add a "custom compliance rules" feature tomorrow. The rule engine is not novel. The browser extension is not novel. What is the thing that makes this *ours* and not just another AI compliance tool?

3. **Beachhead matters.** Crypto/blockchain compliance is a small market. If we start there, we need a credible story for how we cross into financial services, pharma, legal, etc. — and those markets have enterprise sales cycles, procurement processes, and existing vendor relationships we don't have.

4. **GTM is unspecified.** Who sells this? How do we reach compliance heads at regulated organisations? We don't have enterprise sales infrastructure. The brief needs a rough GTM sketch before I'm comfortable.

5. **Opportunity cost.** Every team allocated to this is a team not building in DeFi/blockchain where we have deep domain expertise and existing distribution. The bar for a non-core product should be higher.

**Verdict**: Conditional support — I want to see answers to: (a) what is the defensibility argument beyond "we have Quimby"? (b) is there a concrete GTM motion that doesn't require building an enterprise sales team? (c) can we validate demand with crypto/blockchain companies in our existing network before committing to build?

---

### PM Perspective

The brief captures the problem well — the compliance review bottleneck is specific, the user pain is concrete, and the before/after workflow is clear. But there are gaps in specificity that need tightening before this moves to Step 2.

**What's strong**:

1. The problem articulation is excellent. "Content volume grows, compliance headcount doesn't, the bottleneck gets worse over time" — this is a structural problem, not a situational one. Good.
2. The form factor insight is correct. Copy-paste-to-webapp is a known adoption killer. Inline checking where the user writes is a meaningful UX improvement, and Grammarly's success validates the extension model.
3. The buyer/user split is well-identified. Compliance buys, writers use. Both get value. This is a healthy dynamic for B2B SaaS.

**What needs tightening**:

1. **The user is too generic.** "Writers in regulated organisations" covers marketing, comms, IR, customer support, legal, and more. These have very different workflows, content types, and compliance requirements. Which writer, at which type of organisation, producing what kind of content? The Step 2 problem statement needs a named, specific user — not a category.

2. **Accuracy expectations are undefined.** The brief mentions false positives/negatives as an open question, but this is more fundamental than that — it's the core product risk. If the AI isn't accurate enough, the product is actively harmful (false confidence). We need to define what "good enough" looks like before building anything. What's the baseline? How does Quimby perform today against Tezos rules?

3. **The "audit trail" feature is mentioned but unspecified.** For compliance teams, the audit trail might be the *primary* value — not just the inline checking. "We can prove every outbound communication was checked against current rules at the time of writing" is a powerful compliance argument. This needs to be either in scope or explicitly deferred.

4. **Data handling is a blocker, not a question.** Regulated organisations will not send confidential communications to a third-party AI API without clear answers on data residency, processing agreements, and retention. This isn't an open question — it's a hard requirement that shapes the architecture. We need to know our position on this before Step 2.

5. **Extension-only is risky.** Gmail and Outlook can change their DOM structure at any time. Extensions that inject into third-party web apps are fragile. We should consider whether the MVP should be extension-first or whether an API + integration approach (Slack bot, email gateway) is more durable.

**Verdict**: Support — the problem is real and the framing is sound. But the brief needs: (a) a more specific user definition, (b) a stated position on data handling, and (c) clarity on whether the audit trail is a core feature or a v2 item, before moving to Step 2.

---

### Tensions

1. **Strategic fit**: CPO questions whether this is the best use of the company's blockchain/DeFi expertise. PM sees a valid problem regardless of domain alignment. The tension is: does this product need to leverage our unique capabilities, or is "we can build great software and we have an existing codebase" sufficient justification?

2. **Defensibility vs. speed**: CPO wants a moat argument. PM is more focused on execution quality and specificity. Neither has identified a clear, durable competitive advantage beyond the Quimby head start and crypto/blockchain relationships.

3. **Scope of MVP**: PM flags audit trail as potentially the core value for the buyer (compliance team), which could expand scope. CPO wants the smallest possible bet. This tension will need resolution at Step 2.

---

### Synthesis

The idea is well-framed and addresses a real, structural problem in regulated organisations. Both personas support moving forward, but with conditions. The key risks are:

- **Defensibility is weak.** The Quimby codebase is a time advantage, not a moat. The team needs to articulate what makes this product defensible beyond "we got there first." Possible angles: deep compliance rule libraries for specific verticals (crypto first), the audit trail as a compliance-grade feature, or network effects from shared rule templates across organisations.
- **GTM needs a sketch.** Crypto/blockchain companies in our network are the obvious beachhead, and this should be validated in Step 2.5 demand validation. But the path from beachhead to broader market needs at least a hypothesis.
- **Data handling is architectural.** The answer to "where does checked text go?" shapes the entire technical approach and must be resolved before Step 2.

**Recommended path forward**: Proceed to Step 2 with the conditions below addressed in the problem statement.

---

### Gate: Proceed?

- **Conditional** — proceed with the following modifications:
  1. Narrow the target user to a specific role at a specific type of organisation (recommend: comms/marketing at crypto/blockchain companies as beachhead)
  2. State a position on data handling and processing (on-device vs. cloud, data residency)
  3. Include a defensibility hypothesis beyond "we have Quimby"
  4. Sketch a rough GTM motion (who sells, how do we reach buyers)
  5. Define whether audit trail is core to MVP or deferred

---

## Debate: Problem Statement — Step 2

**Date**: 2026-02-18
**Participating personas**: Devil's Advocate (first), CPO, PM, UX

---

### Devil's Advocate (goes first)

I've reviewed the problem statement and the Step 1 conditions that were addressed. The problem is real — I don't dispute that. But there are specific risks this team must answer before I'll clear this gate.

**1. Platform dependency is a category-level risk (Constraint).**
The entire product concept depends on injecting a content script into Gmail, Outlook Web, and other third-party web apps via a browser extension. Google and Microsoft can break this at any time — DOM changes, Manifest V3 restrictions, CSP headers that block injection. Grammarly survives this because they have a 200-person engineering team maintaining compatibility. We don't. — **Question for the team**: What is the fallback if the browser extension model breaks on a major platform? Is there an alternative delivery mechanism (API, native integration, email gateway) that preserves the core value without platform dependency? This must be answered in the tech spec, but the team should have a directional answer now.

**2. Data processing of confidential communications (Constraint).**
The problem statement says "cloud processing with explicit data controls" and "process-and-discard." That's a good start, but regulated crypto companies are increasingly subject to data residency requirements (MiCA in EU, various APAC frameworks). Sending compliance-sensitive text to a US-hosted API that proxies to OpenAI is a non-starter for EU-regulated entities. — **Question for the team**: Which AI provider will process the text, and where? Can we offer EU-hosted processing at launch? If not, are we limiting our beachhead to US-based crypto companies only? This is architectural and must be settled before the tech spec.

**3. Liability when the tool misses a violation (Constraint).**
The problem statement correctly identifies false negatives as a risk, but doesn't address the liability question. If an organisation relies on this tool and a violation slips through, who is liable? The tool vendor (us) or the organisation? This isn't theoretical — in financial services, "we used an AI tool to check" is not a defence if the content violates regulations. — **Question for the team**: What is our legal position on liability? Our ToS must explicitly disclaim that the tool is an aid, not a substitute for human review. This is standard for compliance tooling, but it must be in place before any customer signs up. Flag for legal review.

**4. Browser extension store policies (Monitor).**
Chrome Web Store and Firefox Add-ons have policies about extensions that read and transmit page content. An extension that reads everything the user types in Gmail and sends it to an external server will trigger review scrutiny. — **Question for the team**: Have we reviewed Chrome Web Store policies for extensions that access page content? Is there a risk of rejection or removal? This is a monitor item — research it during feasibility, but it's not a blocker today.

**5. OpenAI/LLM provider terms of service (Constraint).**
If we're processing compliance-sensitive text through OpenAI's API, we need to confirm: (a) their data usage policy (do they train on API inputs?), (b) their enterprise/business terms, and (c) whether our use case violates any restrictions. Some LLM providers restrict use for legal/compliance decision-making. — **Question for the team**: Confirm that our intended AI provider's ToS permits this use case and that enterprise API terms include zero data retention.

**Verdict**: **Conditional** — No hard blockers, but the following must be resolved:
- Platform dependency fallback must have a directional answer before Step 5 (at latest)
- Data residency position (US-only beachhead, or EU-capable at launch?) must be decided before tech spec
- Liability disclaimer must be drafted and reviewed by legal before any customer signs up
- AI provider ToS confirmation required before build begins

---

### CPO Perspective

The problem statement is materially stronger than the idea brief. The Step 1 conditions have been addressed — I now have a specific user, a data handling position, a defensibility hypothesis, a GTM sketch, and a decision on audit trail scope. Let me assess each.

**Target user**: Comms/marketing at crypto/blockchain companies, 50–500 employees. Good. This is specific, reachable through our network, and faces real compliance pressure. The buyer (compliance head) is clear. I buy this beachhead.

**Defensibility**: The three angles (vertical rule libraries, audit trail as infrastructure, network effects) are a reasonable starting hypothesis. The vertical rule libraries angle is the strongest for the beachhead — pre-built Tezos/SEC crypto/MiCA rule sets would genuinely differentiate vs. a generic AI text checker. Network effects are speculative and shouldn't be relied on. The audit trail creates switching costs, which is real but takes time to compound. Overall: the defensibility story is "good enough for a POC bet" but would not survive a Series A pitch without validation.

**GTM**: Founder-led sales into our existing network is the right motion for beachhead. No enterprise sales team needed. 14-day free trial → paid is standard. The expansion story (fintech, public companies, compliance consultancies) is plausible but unvalidated — that's fine for now. The real test is whether 5–10 crypto companies in our network will pay $20–40/seat/month within 3 months of launch.

**Revenue model**: Per-seat subscription is correct. $20–40/user/month is plausible for the value delivered (risk reduction + time savings). At a 10-person comms team, that's $200–400/month — a no-brainer if the tool works. Unit economics look strong: AI API costs per check are cents; infrastructure is minimal. >90% gross margin is achievable.

**Audit trail as core MVP**: I agree. The compliance head buys this because of the audit record, not because the writer has a nicer workflow. Both features must ship together.

**Concern**: The problem statement evidence table is honest — "willingness to pay" is Assumed, not Validated. This is exactly what Step 2.5 must test. I will not approve building past the Shark Tank gate without at least 3 compliance heads at crypto companies saying "yes, I would pay for this."

**Verdict**: **Support** — proceed to demand validation. The problem is real, the user is specific, and the business case is plausible. Validate willingness to pay in Step 2.5.

---

### PM Perspective

The problem statement is well-structured and addresses every condition from Step 1. The user is specific, the data handling position is stated, the audit trail is in scope. Good. A few items to tighten:

**1. Accuracy is still undefined.** The evidence table marks AI accuracy as "Validated (partial)" based on Quimby's GPT-4.1 results against Tezos rules, but there's no number. Before we build a product that compliance teams rely on, we need a baseline. — **Action needed**: Run a structured evaluation of Quimby's accuracy against a sample set of Tezos compliance rules. Measure precision (false positive rate) and recall (false negative rate). This should be a pre-build spike, ideally during or before Step 2.5.

**2. The "first pass, not replacement" framing is critical.** The out-of-scope section correctly says this is not a full replacement for human review. This framing must be consistent everywhere — in the product, in marketing, in the ToS. If a compliance head perceives this as "fire your compliance team," they won't buy it. If they perceive it as "your compliance team spends less time on routine checks and more time on judgment calls," they will. Messaging matters.

**3. Rule management complexity.** The problem statement focuses on the writer's experience and the compliance team's audit trail, but the compliance team's other workflow — creating, editing, and managing rules — is not addressed. How complex is this? For the beachhead, can we pre-populate rules and the compliance team just tweaks them? Or do they need to build rule sets from scratch? This affects onboarding friction significantly.

**4. Multi-tenancy.** Each organisation has different rules. The problem statement doesn't explicitly state that the product is multi-tenant with organisation-scoped rules. This is obvious architecturally but should be stated.

**Verdict**: **Support** — with the note that an accuracy baseline evaluation is needed before or during demand validation (to have real numbers to share with potential customers).

---

### UX Perspective

The problem is well-defined from a workflow perspective — I can see the before and after clearly. A few observations:

**1. The writer's emotional context matters.** Writers in this scenario are not compliance experts. They're marketing people under pressure to publish. When the extension highlights a violation, they need to understand *why* it matters, not just *what* to change. "This sentence implies guaranteed returns, which violates SEC guidance on crypto promotional communications" is actionable. "Rule 14 violated" is not. The AI's explanation quality is a UX requirement, not just a technical feature.

**2. Trust calibration is the core UX challenge.** If the tool flags too many false positives in the first session, the writer will ignore it (alert fatigue — exactly the Grammarly pattern). If it misses things early on, the compliance head will distrust it. The first-run experience must be carefully calibrated. Consider: a "confidence mode" setting where compliance admins can choose strict (flag more, miss less) vs. balanced (fewer flags, some risk) thresholds.

**3. The buyer and user have different UX needs.** The writer needs inline, fast, non-disruptive checking with clear explanations. The compliance head needs a dashboard: audit trail, violation trends, rule effectiveness, team compliance scores. These are two different products UX-wise, sharing a backend. Both need to be designed, but the writer experience is the one that determines adoption.

**4. Research gap is real.** We have not talked to compliance heads or writers at target companies. The problem statement is based on Quimby's internal experience, which is valuable but not the same as external validation. — **Recommendation**: Include 3–5 user interviews (compliance heads + writers) in the demand validation step. Don't just ask "would you pay?" — observe their current workflow. What tools do they use today? Where is the pain sharpest?

**Verdict**: **Support** — the problem is real and the workflow improvement is clear. Include user interviews in demand validation. Prioritise explanation quality and trust calibration as core UX requirements.

---

### Tensions

1. **Accuracy baseline**: PM wants a measured accuracy baseline before building. CPO wants to move fast to demand validation. Resolution: run a lightweight accuracy evaluation as a parallel spike — it takes days, not weeks, and gives real numbers for customer conversations.

2. **Platform dependency**: DA flags extension fragility as a structural risk. The rest of the team accepts it for MVP but acknowledges a fallback is needed. Resolution: accept extension as MVP form factor; document fallback options (API + integrations) in the tech spec for v2.

3. **Rule management scope**: PM flags that compliance teams need to manage rules, not just benefit from checking. This could expand scope. Resolution: for MVP, pre-populate rules for the crypto vertical and provide a simple rule editor. Full rule management is v2.

---

### Synthesis

The problem statement passes the Step 2 gate. The Devil's Advocate raised no hard blockers — all concerns are constraints or monitor items with clear resolution paths. All four personas support proceeding.

Key decisions made:
- **Beachhead**: Crypto/blockchain companies, 50–500 employees. Our network is the GTM channel.
- **Data handling**: Cloud processing with process-and-discard. EU residency is a constraint to address in tech spec.
- **Audit trail**: Core to MVP — it's the buyer's primary value.
- **Accuracy**: Parallel spike to measure Quimby's current accuracy before/during demand validation.
- **Platform risk**: Accepted for MVP (browser extension); fallback to be documented.
- **Revenue**: Per-seat subscription, $20–40/user/month. Validate willingness to pay in Step 2.5.

**Recommended path forward**: Proceed to Step 2.5 (Demand Validation). Generate an action pack for the team.

---

### Gate: Proceed?

- **Yes** — all key personas support. DA conditions are constraints (not blockers) with stated resolution paths.
  - Proceed to Step 2.5 (Demand Validation)
  - Parallel spike: Quimby accuracy evaluation
  - DA constraints to track: platform fallback, data residency, liability disclaimer, AI provider ToS

---

## Research Note: Regulatory Landscape & Beachhead Refinement

**Date**: 2026-02-18
**Triggered by**: PM review of whether US enforcement softening and offshore migration undermine the beachhead ICP.

### Key findings

1. **US has softened significantly**: SEC dropped 89+ enforcement cases in early 2025, dismissed Coinbase/Kraken, replaced Gensler with pro-innovation chair. But SEC marketing rules (Rule 206(4)-1) and FINRA Rule 2210 still apply. Fines still $250K–$1M per violation.
2. **EU/MiCA is tightening**: Full enforcement July 2026, no extensions. Fines up to 12.5% of turnover. Over €540M in penalties already issued. CASPs must have licences, AML/CFT, governance, audit-ready systems.
3. **UK/FCA actively enforcing**: First crypto marketing enforcement action taken Feb 2026 against an offshore platform. Mandatory risk warnings, cooling-off periods, ban on referral bonuses. Expanding scope through 2026-27.
4. **"Offshore" jurisdictions are no longer light-touch**: Dubai VARA requires VASP licences, mandatory AML/CFT. Cayman implementing OECD CARF reporting in 2026. Singapore MAS has its own framework.
5. **Extraterritorial reach**: FCA and MiCA apply to any company targeting EU/UK users regardless of incorporation. English-language websites, EUR/GBP acceptance, and user counts trigger jurisdiction.

### Impact on project

- **Beachhead refined**: Weight toward EU/UK-regulated or EU/UK-targeting crypto companies, not US-first. The compliance pain is sharpest and increasing in these jurisdictions.
- **Rule library scope updated**: MiCA communication requirements, FCA crypto promotion rules, SEC marketing rules, VARA disclosure requirements — multi-jurisdictional coverage is a differentiator.
- **Data residency elevated**: EU hosting is now a launch requirement, not a roadmap item. Updated in problem statement.
- **Offshore migration does not kill ICP**: Target is companies that have a compliance function — not all crypto companies. Extraterritorial reach means offshore companies targeting EU/UK users still need compliant communications.

### Artifacts updated
- `02-problem-statement.md`: Target user, data handling, defensibility, risk severity, evidence table, research gaps all updated.

---

## Step 2.3 — Quick Business Case (2026-02-19)

**Artifact**: `02.3-quick-business-case.md`

### Binary Filters

| Filter | Verdict |
|---|---|
| Margin (100%+ gross) | **Pass** — per-seat SaaS, ~90% gross margin, AI API costs are cents per check |
| Buildable (3-month MVP) | **Pass** — T-shirt M, Quimby codebase accelerates, all skills in-house |
| Wedge (defensible vs. top 2) | **Pass** — only inline browser extension with crypto-specific compliance rules; Norm AI is enterprise-only/no extension, Grammarly is not compliance-grade |

### Strategic Fit Scorecard

| Dimension | Score | Key factor |
|---|---|---|
| Demand Confidence | 3 | Internal validation (Quimby), no external WTP yet |
| Strategic Leverage | 3 | Reinforcing — uses existing codebase + network, but not core DeFi |
| Revenue Velocity | 4 | Day-one revenue, identified early customers via network |
| Competitive Window | 4 | MiCA July 2026 deadline, FCA enforcement active, no crypto-specific competitor |

**Min: 3 | Sum: 14**

### Classification: **Strong**

All filters pass, no dimension below 2, competitive gap is real. Proceed to demand validation — the specific question to validate is willingness to pay at $20–40/user/month among crypto compliance heads.

### CPO Note
This passes the business case filter cleanly. The competitive window score (4) is the strongest argument for acting now — MiCA full enforcement in July 2026 means crypto companies need compliance tooling this year, and nobody else is serving them. The weakest link is Demand Confidence (3) — purely internal validation. Step 2.5 must upgrade this to a 4 (direct signal from target users) or the project should be deprioritised against alternatives with stronger demand evidence.

---

### Step 2.3 Revision: Seat Count & Pricing Model (2026-02-19)

**Issue**: The original unit economics assumed 10 comms/marketing seats per org. Research into actual company sizes found this is optimistic for the beachhead.

**Research findings**:
- Bitpanda (~900 employees): 35-person marketing team (~4% of headcount)
- Bitvavo (~500 employees): est. 15–25 marketing/comms
- Tezos Foundation (~64 employees): est. 3–5 comms team
- Pattern: marketing/comms is ~4–6% of total headcount at crypto companies
- At beachhead targets (50–150 employees), the realistic seat count is **4–8 people** (including compliance team, legal, and executives who write public content)

**Impact**: At per-seat pricing of $25/user/month, a 4-seat beachhead org pays only $100/month. This is marginal — need 50+ orgs to reach meaningful revenue, not 10.

**Resolution**: Revised business case to explore per-org tiered pricing ($199/month for up to 10 seats) alongside per-seat. Both models will be tested in demand validation conversations. Discussion guide updated with explicit questions on team size (Q7) and pricing model preference (Q8–9).

**Artifacts updated**:
- `02.3-quick-business-case.md`: Seat count analysis, pricing model comparison table, revised unit economics and revenue projections
- `actions/demand-validation.md`: Discussion guide updated — added team size question (Q7), split WTP into open-ended (Q8) and model comparison (Q9), added team size and pricing model fields to results capture

