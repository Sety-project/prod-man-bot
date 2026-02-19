# Why Step 2.3 Exists: Quick Business Case

## The Problem

The pipeline as originally designed validated projects individually — is the problem real (Step 2), will people pay (Step 2.5) — but had no mechanism for comparing projects against each other or filtering on commercial fundamentals before consuming team bandwidth on demand validation.

The result: 10 projects reaching demand validation simultaneously, all with validated problems, but no way to stack-rank them or kill the ones that are commercially unviable. Demand validation is cheap relative to building, but it's expensive in team attention. If one person runs validation for 10 projects in parallel, they do none of them well.

## What Was Missing

| Analysis | Can the bot do it? | Was it in the pipeline? |
|---|---|---|
| Competitor landscape | Yes — desk research | No |
| Revenue model sketch + unit economics | Yes — back-of-napkin | No |
| TAM/SAM sizing (rough) | Yes — directional | No |
| Effort estimate (t-shirt) | Partially — Tech Lead gut check | No (Tech Lead entered at Step 4) |
| Strategic fit scoring against company goals | Yes — mechanical | Rough signal in idea brief, never revisited |
| Margin viability against 100%+ constraint | Yes — structural check | No |
| Regulatory complexity assessment | Partially — DA does blockers, not cost/timeline | Blockers only |

Half of these are things the CPO needs before letting a project consume team time. The company's funnel target is "100+ ideas reviewed, 10–15 to POC/market test." That means ~90% should die before demand validation. The filter wasn't aggressive enough because it only asked "is the problem real?" and not "is this a good business for us?"

## The Solution: Step 2.3

A bot-generated quick business case, inserted between Step 2 (problem validated) and Step 2.5 (demand validation). No human effort required — pure desk research and structured analysis. Three sections:

### 1. Competitive Landscape

What the PM persona was already being called on to do ad-hoc:

- Who else solves this? Name them.
- What's their model, pricing, and weakness?
- What's our wedge — why do we win against them specifically?
- Is this a crowded space, an emerging one, or a new category?

### 2. Revenue & Margin Sketch

- Proposed revenue model (tx fee / subscription / licensing / etc.)
- Back-of-napkin unit economics: what does one customer pay, what does it cost to serve?
- Does this pass the 100%+ gross margin constraint?
- Revenue at 100 customers, 1,000 customers — does this move the needle?

### 3. Strategic Fit Scorecard

- Scored across four dimensions (see `docs/scorecard.md`)
- Domain expertise available in-house? (reference the expertise table in `company/vision.md`)
- Reusable infrastructure overlap with existing products?
- Time sensitivity — is there a market window?

### 4. Tech Lead Gut Check

Brought forward from Step 4 as a lightweight input:

- T-shirt size (S/M/L) for 3-month MVP feasibility
- Flag any skills outside the in-house expertise table
- This alone kills projects that can't possibly ship in 3 months

## Filtering Logic

After Step 2.3, projects fall into three categories:

- **Strong** — problem validated, business case holds, competitive position defensible. Proceed to demand validation.
- **Weak** — problem is real but business case is shaky (bad margins, crowded market, no wedge). Kill or park. Do not proceed to demand validation.
- **Conditional** — business case depends on an assumption that demand validation could resolve (e.g., "viable if WTP is above $X/month"). Proceed to demand validation with that specific question framed.

This means demand validation isn't "does anyone want this?" in the abstract — it's testing the specific commercial assumptions from the business case.

## Impact on the Funnel

The cost of adding this step is near-zero — it's all bot work. The cost of not adding it is burning team bandwidth on demand validation for projects that should have been killed on a spreadsheet.

With 10 projects at Step 2, Step 2.3 should typically cut that to 4–5 proceeding to demand validation. The rest die on competitive analysis ("four well-funded competitors already do this"), margin math ("this is a services business in disguise"), or strategic fit ("we have zero expertise here and no moat").

## Template

See `templates/02.3-quick-business-case.md` for the full template.

## Scoring Methodology

See `docs/scorecard.md` for the four-dimension scoring system and portfolio ranking methodology.
