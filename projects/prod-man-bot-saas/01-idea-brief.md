---
title: "Idea Brief: Prod-Man-Bot SaaS"
---

# Idea Brief: Prod-Man-Bot SaaS

> **Pipeline**: Step 1 of 9\
> **Purpose**: Expand a raw idea into a structured brief before any debate begins.\
> **Created by**: PM Bot (no debate at this stage)

---

## The Idea

**In one sentence**: Productise prod-man-bot as a multi-tenant SaaS with local/segregated data, targeting VC firms and businesses that want AI-powered research and product evaluation without paying consultancy rates.

**Restated for clarity**: Build a multi-tenant SaaS platform that delivers structured, AI-orchestrated product and investment analysis — using the prod-man-bot workflow, persona framework, and pipeline logic — with data segregation between tenants, sold to VC firms (investment opportunity evaluation) and enterprise strategy teams (product evaluation, build-vs-buy, competitive research) who currently pay consultancies for comparable outputs.

---

## Initial Framing

### What problem might this solve?

Structured, expert-quality analysis of product ideas and investment opportunities is expensive, slow, and consultant-dependent. VC firms pay analysts and advisors to run pattern-matched due diligence across opportunities; enterprise strategy teams commission consultancies for product evaluation and go-to-market research. Both jobs are largely repeatable and data-intensive — the kind of structured reasoning that an AI-orchestrated workflow with embedded domain knowledge can systematise at a fraction of the cost and on demand.

### Who might this be for?

Two co-primary segments served by the same product via configurable workflow templates:

1. **VC firms / investment analysts** — need to evaluate startup investment opportunities against a consistent framework quickly. Pain: pattern-matched due diligence is slow, expensive (analysts + external advisors), and inconsistent across partners. VC firms are already DIY-building structured memo workflows using tools like Relevance AI and CrewAI — strong demand signal. Pricing ceiling much higher: existing intelligence tools (CB Insights ~$60K/year, PitchBook $100K+/year) set the reference point. Segment not in `company/target-market.md` — new segment requiring explicit case.

2. **Enterprise product and strategy teams** — scale-ups and mid-market companies that currently engage consultancies for structured product evaluation, competitive research, or build-vs-buy assessments. Pain: consultancy engagements are expensive (£50k–£500k), slow, and produce documents that go stale. Demand signal: internal proxy only (this system). Pricing range: $15K–50K/year (Crayon/Klue competitive reference). Segment not in `company/target-market.md` — new segment.

Both are B2B buyers in mature markets — Mode B (cannibalise existing consultancy/analyst/intelligence spend). Served by one product: the pipeline logic is identical; the variation is at the configuration layer (which workflow templates, personas, and pipeline variant load at tenant onboarding).

### What would success look like?

- For the user: A VC analyst can run a structured investment evaluation in hours, not weeks; an enterprise team can produce a board-ready product assessment without an external engagement.
- For the company: A subscription SaaS product generating recurring B2B revenue from day one, demonstrating that the company's AI orchestration expertise is commercially valuable beyond internal tooling.

### How might it create value?

- For the user: 10–50x faster structured analysis at 1/10th the consultancy cost; consistent framework applied to every evaluation; proprietary institutional context that accumulates per-tenant.
- For the company: Recurring SaaS revenue (high gross margin); a demonstration asset for the incubation programme itself; potential to sell the evaluation framework to buyers in adjacent domains.

---

## Product Shape Disambiguation

**The underlying problem** (no product type, no solution):
> Organisations that must evaluate product ideas or investment opportunities cannot access structured, expert-quality analysis quickly and affordably — they are dependent on expensive external consultants or thin internal capability, leaving decisions either delayed, under-analysed, or over-budgeted.

**Shapes that could address this problem**:

| Shape | Description | Best suited if... | Deprioritised because... |
|---|---|---|---|
| Multi-tenant SaaS (the implied one) | A hosted platform with tenant data segregation, the prod-man-bot pipeline as product, subscription revenue | Buyers want speed, simplicity, and don't want to manage infrastructure | — (chosen) |
| API / developer product | Expose the orchestration engine as an API for buyers to integrate into their own tooling | Buyers are technical, want to own the UX, and have integration teams | Longer sales cycle, harder to demo value; ACV requires larger integration investment to justify |
| White-label for consultancies | Sell the workflow engine to boutique consultancies as a delivery productivity tool | Consultancies want to improve margins on existing engagements | Misaligned incentives — consultancy's revenue depends on time, not throughput; most consultancies will resist |
| Prosumer / individual license | Sell to individual PMs, founders, analysts | Lower price sensitivity; self-serve acquisition | Lower ACV; doesn't justify enterprise-grade data segregation; the real pain is at team/org level |

**Shape relationship**: Complementary
> SaaS (the chosen shape) has standalone value immediately. An API product could compound the moat by embedding the engine into VC portfolio management tools or enterprise strategy platforms — but each works alone. The SaaS is phase 1; API is a v2 distribution play if enterprise integrations demand it.

**Shape chosen for this pipeline run**: Multi-tenant SaaS with configurable workflow templates — serving both VC investment evaluation and enterprise product strategy from one product. The pipeline logic is identical across both ICPs; tenant onboarding selects the workflow variant (VC due diligence / product strategy), which pre-loads the appropriate pipeline steps, persona set, and templates. This is a configuration decision, not two separate products. The configurable workflow architecture must be a first-class design decision — not a bolt-on — to realise the dual-ICP benefit without doubling execution complexity.

**Analogy check**: The idea was described as "a bit meta" — the analogy is "sell the tool that builds the products." The analogy holds in the sense that the workflow is the product; it breaks down in the sense that customers will not perceive themselves as buying a "PM bot" — they will perceive themselves as buying a faster, cheaper alternative to a consultancy engagement. The framing for sales and positioning should be "replace the consultancy retainer," not "AI product management tool."

---

## Initial Assumptions

1. There is willingness-to-pay among VC firms or enterprise strategy teams sufficient to displace or supplement a portion of consultancy spend (minimum: £500–£5,000/month per tenant at MVP)
2. The prod-man-bot workflow and persona framework is differentiated enough that a generic AI assistant (ChatGPT, Claude.ai) is not a sufficient substitute — the embedded pipeline logic and debate protocol are the product
3. Data segregation at the tenant level is achievable within 3 months as a multi-tenant cloud SaaS (not on-prem)
4. The company can serve an entirely new buyer segment (VC / enterprise strategy) without deep domain expertise in those buyers' internal workflows, because the workflow is the product
5. A working internal prototype (this very system) is a credible MVP demo that can accelerate demand validation
6. A subscription revenue model (monthly or annual) is the correct model for this segment — customers pay ongoing, not per-project

---

## Open Questions Before Step 2

1. ~~**Primary segment**: VC firms or enterprise strategy teams?~~ **Resolved (2026-03-16)**: Both ICPs served by one product via configurable workflow templates. The pipeline logic is identical; tenant onboarding selects the workflow variant. Step 2.3 to model unit economics for both ICPs.
2. **Data segregation architecture**: "Local/segregated data" was user-stated. On-prem deployment vs. private cloud tenancy vs. contractual data handling guarantees are three very different things with very different MVP scope implications. Must be defined before user stories are written.
3. **AI durability**: What keeps this above the AI replication line in 18 months? The embedded pipeline logic and domain-specific debate protocol must be articulated as a defensible moat — not just "we built it first."
4. **Customisation model**: Can tenants extend or override personas and pipeline steps? Or is the workflow opinionated and fixed? This is a product architecture decision with significant scope implications.
5. **Demand validation approach**: Can the company use its own internal use of prod-man-bot as a design partner case study, or does it need external design partner conversations to validate willingness-to-pay?

---

## Strategic Signals

- **Rough alignment with company vision**: Medium — B2B SaaS using AI orchestration expertise is in "also viable if idea is strong" territory. Not DeFi/blockchain, but the company has AI expertise and a working prototype. The incubation programme explicitly allows non-crypto products.
- **Rough alignment with ICP**: Low — neither VC firms nor enterprise strategy teams appear in `company/target-market.md`. A new segment case must be made at Step 2.
- **New capability required**: No — the core AI orchestration, full-stack web, and design capabilities are all in-house. The gap is in enterprise sales motion, which is a GTM risk not a build risk.
- **Estimated complexity**: Medium — the product already exists as a prototype; the work is productising (auth, multi-tenancy, data segregation, billing). 3 months is tight but achievable if scoped correctly.
- **AI replication test**: Unclear — a generic AI assistant cannot replicate the embedded debate protocol, persona framework, and 9-step pipeline. But a competent developer *could* build a similar workflow product in a weekend using agentic tooling. The moat is in the specificity and depth of domain knowledge encoded, not in the existence of the wrapper. **Flag for Devil's Advocate at Step 2.**
- **Embedded knowledge signal**: Mixed — the personas, templates, and pipeline steps are encoded domain knowledge. But the core LLM capability is rented from Anthropic. If the templates and workflow are the IP, they are replicable by a determined competitor. The tenant-specific institutional memory that accumulates over time is the more durable embedded knowledge argument.
- **18-month durability**: Uncertain — foundation models will continue to improve at structured analysis. The durability argument must rest on: (a) tenant-specific institutional context that compounds over time, (b) the switching cost of a team that has built its evaluation history inside the platform, and (c) the domain-specific depth that generic assistants won't replicate for niche workflows like DeFi or regulatory analysis. **Flag for Devil's Advocate at Step 2.**

> These are directional signals only — not assessments. The debate in Step 2 will assess them properly.

---

_Project slug_: `prod-man-bot-saas`
_Created_: 2026-03-16
