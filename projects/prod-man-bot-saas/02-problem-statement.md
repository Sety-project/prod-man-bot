---
title: "Problem Statement: Prod-Man-Bot SaaS"
---

# Problem Statement: Prod-Man-Bot SaaS

> **Pipeline**: Step 2 of 9\
> **Purpose**: Define the problem precisely and validate it's worth solving.\
> **Debate required**: Devil's Advocate (first), CPO, PM, UX

---

## The Problem

**Problem statement** (one sentence, precise):
> Organisations that must make high-stakes product or investment decisions — whether evaluating a new product initiative internally or a startup opportunity as an investor — cannot access structured, expert-quality analysis quickly and affordably without commissioning expensive consultancy engagements or building bespoke AI workflows from scratch, leaving decisions delayed, under-analysed, or driven by incomplete evidence.

**Affected users** (two co-primary ICPs, same product):

**ICP A — VC investment analyst**: Investment analyst or partner at a VC or corporate venture fund, responsible for evaluating inbound deal flow and producing investment memos. Currently relies on data platforms (PitchBook, CB Insights) for signals and human judgment or bespoke AI workflows (Relevance AI, CrewAI) for structured narrative analysis. Pain: pattern-matched structured evaluation is slow, inconsistent across partners, and expensive to automate without engineering resources.

**ICP B — Head of Product / VP Product**: Product leader at a tech-enabled scale-up (100–1,000 employees), accountable for evaluating new product initiatives and presenting validated proposals to their CEO or board. Has budget for software tools but not a standing consultancy retainer. Pain: structured adversarial evaluation doesn't exist as a self-serve capability — options are expensive consultancy or unstructured internal discussion.

**Frequency**:
- ICP A (VC): Weekly — deal flow evaluation is continuous; a fund evaluating 20–50 deals/month needs a repeatable framework
- ICP B (Enterprise): Monthly/quarterly — major product decisions, roadmap planning, build-vs-buy assessments

**Severity**:
- **Time**: ICP A — hours to days per memo using bespoke AI workflows; weeks without. ICP B — 4–12 weeks for a consultancy engagement; 4–8 hours of prep alone before engagement begins
- **Cost**: ICP A — $60K+/year for CB Insights data alone; engineering time to build bespoke workflows. ICP B — £50k–£500k per formal consultancy engagement; £0 for informal process (high quality cost)
- **Confidence cost**: Both ICPs commit resources based on analysis that lacks a structured adversarial challenge layer — blind spots go undetected until after commitment
- **Opportunity cost**: ICP A — slow evaluation means missed deal windows. ICP B — delayed decisions mean delayed product development

---

## Evidence

> Rate your confidence in each: **Validated** (direct user evidence) / **Assumed** (team belief) / **Unknown** (needs research)

| Evidence point | Confidence | Source |
|---|---|---|
| Product leaders experience this problem | **Validated (proxy)** | The company runs this exact workflow internally via prod-man-bot. The system was built because the problem was real for the team itself. Proxy evidence only — external customer interviews not yet run. |
| Existing solutions are inadequate | **Assumed** | Consultancies are slow and expensive (known). Generic AI tools (Claude.ai, ChatGPT) lack structured debate/evaluation workflow (observable). No direct SaaS competitor identified doing this specific workflow (unverified — needs competitor research at Step 2.3). |
| Users would pay to solve it | **Unknown** | No external willingness-to-pay signal yet. Design partner conversations are Step 2.5. |
| The workflow produces better decisions | **Assumed** | Internal use suggests the structured debate catches blind spots. No formal A/B comparison or outcome tracking. |

**Research gaps** (what we need to learn before high confidence):
- [ ] External validation: do product leaders at scale-ups recognise this problem in the terms we're describing it?
- [ ] Willingness to pay: at what price point does the consultancy-replacement framing resonate vs. the "AI PM tool" framing?
- [ ] Competitor landscape: is there a direct SaaS competitor we haven't identified? (Step 2.3 task)
- [ ] Buying process: who buys this at a scale-up — the Head of Product alone, or does it require IT/security/procurement sign-off?

---

## Root Cause Analysis

- **Surface**: Product leaders don't have a fast, affordable way to produce structured, adversarially-tested product analysis
- **Underlying**: The expertise required — market analysis, technical feasibility, regulatory risk, user research synthesis, commercial modelling — is distributed across specialists and consultants. Assembling it ad-hoc for each decision is expensive and slow. No tool encodes the *process* of assembling it, only the *data* inputs (e.g. market research tools, analytics platforms).
- **Root**: The evaluation framework itself is not encoded anywhere accessible. It lives in the heads of experienced CPOs, consultants, and advisors. When a company can't access those people — because they can't afford them, don't have them in-house, or need an answer faster than they can be assembled — the framework doesn't exist. The result is decisions made without the challenge layer that experienced operators provide.

---

## Problem Scope

**In scope**:
- Structured evaluation of new product ideas and initiatives for enterprise product teams (idea → validated problem → business case → dev-ready spec)
- Structured investment opportunity evaluation for VC firms (thesis → problem validation → feasibility → risk assessment → investment memo)
- Both delivered via the same configurable workflow product — ICP selected at tenant onboarding

**Out of scope**:
- Post-launch product analytics and instrumentation (different problem)
- Roadmap management and sprint tracking (Jira, Linear — already solved)
- Market data sourcing and deal flow aggregation (PitchBook, CB Insights — data layer, not analysis layer)
- Customer/user research execution (interviews, surveys — adjacent but separate)
- Portfolio monitoring and ongoing company tracking (Harmonic, Dealroom — signals layer, not evaluation layer)

**Adjacent problems we're aware of but ignoring**:
- Internal knowledge management (Notion, Confluence) — related but not the same
- AI writing assistants (positioning docs, PRDs) — a component, not the system
- Competitive intelligence platforms — a data input, not the evaluation framework

---

## Hypothesis

If we solve this problem, we expect:

- **User outcome (ICP A — VC)**: An investment analyst can run a structured startup evaluation in 2–4 hours, produce a consistent investment memo, and apply the same framework across all deal flow — replacing bespoke AI workflow builds and reducing partner inconsistency.

- **User outcome (ICP B — Enterprise)**: A Head of Product can run a complete structured product evaluation in 2–4 hours, produce a board-ready output, at a fraction of consultancy cost. Repeat use builds institutional evaluation history.

- **Business outcome**: 10+ paying tenants within 3 months of launch across both ICPs at £1,500–£5,000/month per tenant (VC tenants at the higher end), generating £20k–£50k MRR.

- **Falsification**: If Step 2.5 design partner conversations across both ICPs fail to produce ≥3 explicit expressions of willingness to pay at ≥£1,500/month — or if both ICPs independently report "I'd just use Claude.ai directly" as the primary objection — the workflow differentiation is insufficient and the product shape needs rethinking.

---

## Debate Record

_See `debate-log.md` for full debate transcript._

| Persona | Verdict | Key concern |
|---|---|---|
| Devil's Advocate | Conditional | AI displacement risk unresolved; single Anthropic API dependency; GTM channel unstated |
| CPO | Conditional support | GTM channel must be named; pricing must be sketched; opportunity cost vs. core domain |
| PM | Conditional support | Onboarding UX must be in scope; IP/liability terms must be explicit |
| UX | Conditional support | First-run experience must be designed; concept legibility for non-PM buyers |

**Gate**: [x] Debate complete [x] CPO supports (conditional) [ ] Proceed to Step 2.3
