---
title: "Workflow: Idea to POC"
---

# Workflow: Idea to POC

This is the main pipeline. Every project follows these 9 steps in order. Each step has defined inputs, persona involvement, outputs, and a gate that must pass before the next step begins.

Reference `workflows/debate-protocol.md` for how to run debates.
Reference `templates/action-pack.md` for how to generate action packs when a step requires human legwork.

---

## Action Packs

Some pipeline steps require the team to go and do work that the bot cannot do — run demand validation, resolve compliance questions, source an audit, prepare for a panel review. At these points, the bot generates an **action pack**: a structured, assignable document with specific tasks, instructions, draft materials, and result-capture fields.

**When to generate an action pack**: Any time the pipeline advances to a point where the next gate cannot be passed without human action outside the bot. The bot should generate the action pack proactively — don't wait for the team to ask "what do I do now?"

**Known action pack triggers**:

| Trigger | When | What the pack covers |
|---|---|---|
| Step 2 → 2.5 transition | After problem statement is gated | Demand validation tasks: landing pages, community posts, outreach scripts, design partner conversations |
| Unresolved gate conditions | After any Conditional gate verdict | Specific tasks to resolve each condition (e.g. "confirm jurisdiction with compliance resource", "scope audit timeline") |
| Step 2.5 → 2.7 transition | After demand validation results are logged | Shark Tank prep: gather team info, review memo draft, prepare for panel questions |
| Step 4 spikes | After feasibility check identifies unknowns | Technical spike tasks: prototype, benchmark, or research specific unknowns |
| Step 2.7 panel conditions | After Shark Tank panel returns "Go with conditions" | Specific tasks to resolve each panel condition before Step 3 begins |

**Action pack rules**:
1. Always use `templates/action-pack.md` — never generate action items as freeform conversation
2. Save to `projects/[project-slug]/actions/` with a descriptive filename (e.g. `demand-validation.md`, `resolve-step2-conditions.md`)
3. Pull outstanding conditions from `debate-log.md` into the conditions tracker section
4. Generate draft materials where possible — copy, scripts, survey questions, outreach templates. The team should be able to execute without coming back to the bot for clarification
5. When the team returns with results, log them in `debate-log.md` and assess the gate
6. **Post-gate check**: After every gate verdict, the bot checks whether the verdict includes conditions or next actions that require human work. If yes, generate an action pack immediately — don't wait for the team to ask or for `/next-step` to be called. This applies to all steps, not just the triggers listed above.
7. **Time-box**: Action packs default to a 1–2 week time-box. If the team can't generate signal in that window, that is itself a data point. Extending beyond 2 weeks requires explicit justification logged in `debate-log.md`.

---

## Step 1 — Idea Brief

**Purpose**: Transform a 1-line idea into a structured brief that frames the opportunity before any debate begins.

**Inputs**
- The raw idea (1 sentence from the user)
- `company/vision.md`
- `company/target-market.md`

**Process**
1. Restate the idea in one sentence
2. **Product shape disambiguation** — before expanding the brief, separate the underlying problem from the product shape implied by the 1-liner:
   - Restate the problem without a product type attached (who has the pain, what the pain is, what consequence it has)
   - Name the product shape the 1-liner implies — explicitly, so it can be evaluated rather than inherited
   - Enumerate 2–3 alternative shapes that could address the same problem; note in one sentence why each is deprioritised for this run
   - If the 1-liner uses an analogy to an existing category ("like invoice factoring", "a Shopify for X"), identify where the analogy holds and where it misleads — a bad analogy propagates through regulatory, competitive, and technical framing downstream
   - Populate the Product Shape Disambiguation section of `templates/01-idea-brief.md`
3. Expand into a full initial brief using the remaining sections of `templates/01-idea-brief.md`
4. Do NOT debate yet — just capture and expand

**Output**: `01-idea-brief.md` in the project folder. Also create `index.md` — the project index with a 2–3 bullet summary of the idea/problem, pipeline status table, and links to all artifacts. Update `index.md` at the end of every subsequent step.

**Gate**: Brief is complete and user confirms it captures the intent correctly.

---

## Step 2 — Problem Statement

**Purpose**: Validate that the problem is real, significant, and worth solving. This is the most important gate in the pipeline — bad ideas die here.

**Inputs**
- `01-idea-brief.md`
- `company/target-market.md`
- `company/product-principles.md`

**Process**
1. Draft the problem statement using `templates/02-problem-statement.md`
2. **Devil's Advocate goes first** — before the constructive debate begins, DA reviews the idea for category-level blockers: regulated space, platform risk, obvious legal exposure, operational impossibility. DA also checks the product shape: *"Is the shape chosen at Step 1 the right one for this problem, or did an analogy in the 1-liner foreclose better alternatives?"* DA might consult Compliance for external advice if required. If DA or Compliance raise a hard blocker, resolve it before proceeding to the full debate.
3. Run the **full constructive debate** (CPO, PM, UX, optional: Tech Lead) per `workflows/debate-protocol.md`
4. Revise based on debate synthesis
5. Surface any open questions requiring user input

**Output**: `02-problem-statement.md` in the project folder

**Gate**: DA raises no hard blockers. Constructive debate reaches Support or Conditional Support. CPO must not Oppose.

---

## Step 2.3 — Quick Business Case (Bot-generated, no human effort)

**Purpose**: Before spending team time on demand validation, answer the questions the bot can answer for free: is this a viable business for us? This step filters projects on commercial fundamentals — competitive position, margin viability, strategic fit — so that demand validation bandwidth is spent only on projects worth testing.

**Critical distinction**:
- Step 2 validated the **problem** — is this real pain worth solving?
- Step 2.3 validates the **business** — can we build a viable, defensible product here?
- Step 2.5 validates **demand** — will people pay someone to solve it?

Teams regularly validate a real problem then discover the market is crowded, the margins don't work, or the company has no wedge. This step catches that before humans lift a finger.

**Inputs**
- `02-problem-statement.md`
- `company/vision.md` (strategic bets, margin constraints, expertise table)
- `company/target-market.md` (market entry mode, segment fit)
- `company/product-principles.md`

**Process**
1. Bot generates the quick business case using `templates/02.3-quick-business-case.md`
2. **Competitive landscape**: Name the top 3–5 competitors or alternatives. State their model, pricing, and weakness. Identify the company's specific wedge — why we win.
3. **Revenue & margin sketch**: Propose a revenue model. Back-of-napkin unit economics at 100 and 1,000 customers. Validate against the 100%+ gross margin constraint. Include a bottom-up TAM estimate (price × addressable segment size).
4. **Why Now?**: Name the structural shift (technology, regulation, economics, behaviour) that makes this viable now. State what happens if we wait 12 months.
5. **Strategic fit scorecard**: Score the project across four dimensions (Demand Confidence, Strategic Leverage, Revenue Velocity, Competitive Window) on a 1–5 scale with named anchors. See `docs/scorecard.md` for the scoring methodology.
6. **Tech Lead gut check**: T-shirt size (S/M/L) for 3-month MVP feasibility. Flag any skills outside the in-house expertise table. Include a Buy/Build/Partner breakdown and minimum viable team.
7. **Prototype validation assessment** (Tech Lead): Evaluate whether this idea is a candidate for prototype-as-validation at Step 2.5. Recommend a throwaway prototype over traditional demand validation when ALL of the following are true:
   - The core value prop is **experience-dependent** — users need to interact with it to understand the value (e.g. a visualisation, an interactive tool, a workflow automation)
   - A working prototype can be built in **≤1 week** with in-house skills and existing tools/APIs
   - The key validation question is **behavioural** ("will users actually do X?") rather than attitudinal ("do users want X?")
   If recommended, state: what to build, what to measure, and the 1-sentence validation question it answers. This feeds directly into Step 2.5's technique selection.
8. Bot classifies the project: **Strong** / **Weak** / **Conditional**

**Source traceability**: All factual claims in the business case must include `[Source: ...]` tags. Missing data must be marked `[DATA GAP: what's needed]`. See template for full convention.

**Output**: `02.3-quick-business-case.md` in the project folder

**Gate** — three binary filters (pass/fail):
- [ ] **Margin**: Revenue model structurally supports 100%+ gross margin
- [ ] **Buildable**: Lean team can ship MVP in 3 months with in-house expertise
- [ ] **Wedge**: Specific, defensible reason we win vs. top 2 competitors

Classification:
- **Strong** (all filters pass, no scorecard dimension below 2): Proceed to demand validation
- **Conditional** (filters pass but business case depends on an assumption demand validation could resolve): Proceed with that specific question framed
- **Weak** (any filter fails, or business case is structurally shaky): Kill or park. Do not proceed to demand validation.

**Portfolio ranking**: When multiple projects pass this gate, rank by minimum scorecard dimension (ascending risk), then break ties by sum. See `docs/scorecard.md` for full methodology. This determines the **order** in which projects enter demand validation — strongest bets first.

---

## Step 2.5 — Demand Validation (Recommended before full spec work)

**Purpose**: Before committing to user stories, PRD, and technical spec, get real-world signal that people want this and will pay for it. This is not about building anything — it's the cheapest possible test of market demand.

**Critical distinction**:
- Step 2 validated the **problem** — is this a real pain worth solving?
- Step 2.3 validated the **business** — is this viable and defensible for us?
- Step 2.5 validates **demand** — will people pay someone to solve it?
These are different. Teams regularly convince themselves a problem is real while failing to find anyone who'll part with money to fix it.

**This step can be skipped only if** the team already has strong existing demand evidence (e.g. direct customer requests, existing user base with expressed need, signed LOIs). If skipping, document the evidence in `debate-log.md` and proceed.

**Inputs**
- `02-problem-statement.md`
- Named target user from ICP

**Techniques** — choose what fits the idea and market:

| Technique | What it tests | Signal to collect |
|---|---|---|
| Landing page + waitlist | Does the value prop resonate enough to act? | Signup rate, ICP quality of signups |
| Social teaser | Does the problem/solution generate conversation? | Engagement, shares, inbound DMs |
| Design partner outreach | Will specific named people commit early? | Verbal/written interest, willing to pay signal |
| Pre-sale or LOI | Will people pay before the product exists? | $ committed, or signed letter of intent |
| Community post | Does the target community recognise and engage with the problem? | Replies, upvotes, "this is exactly my problem" responses |
| Throwaway prototype | Will users actually change behaviour when given the tool? (Experience-dependent products only) | Task completion, repeat usage, unprompted sharing, "can I keep using this?" requests |

**Throwaway prototype guardrails** (applies only when this technique is selected):
- **Eligibility**: Only available if the Tech Lead recommended it at Step 2.3 with all three criteria met (experience-dependent, ≤1 week build, behavioural question)
- **Time-box**: 1 week build + 1 week testing. Non-negotiable. If it can't be built in a week, it's not a validation prototype — it's premature product work
- **Scope fence**: The prototype tests ONE interaction or behaviour. No auth, no persistence, no polish. Fake what you can, hardcode what you must
- **Disposability rule**: The prototype code does NOT carry forward to Steps 3–8. It is not the POC (Step 8). It is not the MVP. Log this explicitly in `debate-log.md` at the start of the prototype work. If the team wants to reuse code, that decision happens at Step 7 (Tech Spec) with Tech Lead sign-off
- **Sunk cost firewall**: A completed prototype does not change the Shark Tank gate (Step 2.7). The panel still evaluates the opportunity on its merits. "We already built something" is not evidence of market demand — usage data from the prototype is

**Output**:
1. **Action pack** (generated by bot at start of step): `projects/[project-slug]/actions/demand-validation.md` — populated from `templates/action-pack.md` with project-specific tasks, draft materials, outreach scripts, and result-capture fields. This is the team's execution document.
2. **Results** (filled in by team, logged by bot): Demand signal record in `debate-log.md`. Include:
   - Technique(s) used
   - Raw numbers (signups, responses, conversations)
   - Verbatim quotes (paste them; don't paraphrase)
   - Willingness to pay signal — specific and attributed
   - Surprises — what you learned that wasn't in the problem statement

**Gate** — at least one of:
- [ ] 20+ genuine signups from target ICP (not friends/colleagues/colleagues' friends)
- [ ] Meaningful engagement with relevant audience on teaser content
- [ ] 3+ design partner conversations with explicit strong interest
- [ ] 1+ pre-sale, LOI, or clear verbal commitment to pay

If none of these is achievable, **escalate before proceeding**. Inability to generate any demand signal at zero cost is itself a signal.

**Connection to revenue-at-MVP**: Demand signals gathered here are the evidence base for your pricing and launch strategy. Pre-sales and LOIs from this step convert directly to revenue on MVP day. The 3-month build clock should start only after this gate passes.

---

## Step 2.7 — Shark Tank Gate (Human Review)

**Purpose**: A structured human review panel evaluates the fleshed-out idea and decides go / go with conditions / no-go before the team invests in full spec work. The bot generates the memo; humans make the call.

**Why this exists**: Steps 1–2.5 are cheap — the bot does most of the work and the team does lightweight validation. Steps 3–9 are expensive — full spec, tech review, and build. The shark tank gate prevents that investment from going into ideas that won't survive business scrutiny.

**Inputs**
- All outputs from Steps 1–2.5: `01-idea-brief.md`, `02-problem-statement.md`, demand validation log
- `company/vision.md`, `company/target-market.md`, `company/product-principles.md`

**Process**
1. Bot generates the draft shark tank memo using `templates/02.7-shark-tank-memo.md`, populated from prior step outputs
2. Persona pre-review before human panel (each contributes to their section):
   - **Devil's Advocate** — populates and critiques Section 8 (Regulatory & Legal). Flags any unresolved compliance questions as explicit panel issues. Verdict: No blockers / Conditional / Blocked
   - **CPO** — populates and critiques Sections 4 (Market), 5 (GTM), 6 (Business Model), 12–13 (Strategic Fit, Adoption). Challenges pricing, margin, and defensibility claims
   - **Tech Lead** — populates and critiques Section 3 (Solution, Tech review, Audit). Flags any technical unknowns that would affect the 3-month timeline estimate
   - **PM** — reviews the memo for internal consistency: do all sections align? Are there gaps or contradictions between problem, solution, market, and traction?
3. Bot outputs a completed memo with persona commentary surfaced as inline "Panel Prep Notes" at the end of each section
4. Human panel reviews, scores, and returns a verdict using the Panel Review section of the memo
5. Bot records the panel verdict and any conditions in `debate-log.md`
6. If **Go with conditions**: conditions become required inputs to Step 3. Bot tracks them explicitly.
7. If **No-go**: project is closed. Bot records reasoning in the debate log for future reference.

**Output**: `02.7-shark-tank-memo.md` in the project folder, with panel verdict recorded

**Gate**:
- Panel verdict is **Go** or **Go with conditions**
- All conditions (if any) are documented and acknowledged by the team before Step 3 begins
- **3-month build clock starts here** — the day the panel approves, the countdown begins

**This step cannot be skipped.** The panel exists to provide human judgement that the bot cannot replace — pattern matching against real business experience, political/strategic context, and allocation decisions across the portfolio.

---

## Step 3 — User Stories

**Purpose**: Map out who benefits and how — in specific, testable terms.

**Inputs**
- `02-problem-statement.md`
- `company/target-market.md`

**Process**
1. Draft user stories using `templates/03-user-stories.md`
2. Run a **PM + UX debate**
3. Each story must have an acceptance criterion before proceeding

**Output**: `03-user-stories.md` in the project folder

**Gate**: Every story has an acceptance criterion. PM and UX both support.

---

## Step 4 — Feasibility Check

**Purpose**: Get a technical reality check before investing in full spec work.

**Inputs**
- `02-problem-statement.md`
- `03-user-stories.md`

**Process**
1. Tech Lead reviews the stories and identifies:
   - Technical unknowns / spikes needed
   - Integration requirements
   - Complexity hotspots
   - Build vs. buy recommendations
2. PM reviews Tech Lead assessment for scope implications
3. Output a feasibility summary (no template — inline notes in the debate log)

**Output**: `debate-log.md` entry with feasibility assessment

**Gate**: No critical blockers. Any "Conditional" items have a stated resolution path.

---

## Step 5 — Project Overview

**Purpose**: Synthesise everything into a single project brief that orients the whole team.

**Inputs**
- `01-idea-brief.md`
- `02-problem-statement.md`
- `03-user-stories.md`
- Feasibility notes from Step 4

**Process**
1. Draft the project overview using `templates/04-project-overview.md`
2. Run an **all-persona debate** including Devil's Advocate
3. The overview must include a clear success metric — CPO's red line
4. The overview must name the operational model (support, docs, GTM sketch) — DA's red line

**Output**: `04-project-overview.md` in the project folder

**Gate**: All personas support, including Devil's Advocate. Success metric stated and measurable. Operational model named (even if rough).

---

## Step 6 — PRD

**Purpose**: Define the full product requirements with enough precision that a developer can build without guessing.

**Inputs**
- `04-project-overview.md`
- `03-user-stories.md`
- `company/product-principles.md`

**Process**
1. Draft the PRD using `templates/05-prd.md`
2. Run a **CPO + PM + UX debate**, with Tech Lead review of non-functional requirements
3. PM must be satisfied that every requirement has an acceptance criterion

**Output**: `05-prd.md` in the project folder

**Gate**: PM approves completeness. No open "TBD" items in requirements.

---

## Step 7 — Technical Specification

**Purpose**: Define how the product will be built — architecture, data model, integrations, and implementation approach.

**Inputs**
- `05-prd.md`
- Feasibility notes from Step 4

**Process**
1. Draft the tech spec using `templates/06-tech-spec.md`
2. Run a **Tech Lead + PM debate**
3. Tech Lead flags any scope additions or reductions from the PRD
4. PM approves that the spec covers all PRD requirements

**Output**: `06-tech-spec.md` in the project folder

**Gate**: Tech Lead supports. All PRD requirements traceable to spec items.

---

## Step 8 — POC Scope

**Purpose**: Define the smallest buildable version that validates the core product hypothesis. This is not an MVP — it's a learning artefact.

**Inputs**
- `05-prd.md`
- `06-tech-spec.md`
- `02-problem-statement.md` (the hypothesis to test)

**Process**
1. Draft the POC scope using `templates/07-poc-scope.md`
2. Run a **full all-persona debate** including Devil's Advocate — this is the most contested step
3. Each persona will attempt to cut scope. CPO cuts for focus; Tech Lead cuts for build speed; UX insists on enough to test real user behaviour
4. Devil's Advocate checks: does the POC itself incur legal or compliance exposure? (e.g. storing real PII in a throwaway system, violating a platform's ToS during testing)
5. The synthesis must answer: "What is the single assumption this POC tests?"

**Output**: `07-poc-scope.md` in the project folder

**Gate**: The POC tests exactly one primary hypothesis. All personas support. DA confirms no compliance exposure from the POC itself.

---

## Step 9 — Dev Package

**Purpose**: Generate the complete developer-ready package — populated artifacts plus a CLAUDE.md that orients Claude Code for implementation.

**Inputs**
- All project artifacts from Steps 1–8
- `templates/08-project-CLAUDE.md`

**Process**
1. Verify all previous artifacts are complete and gated
2. Generate the project `CLAUDE.md` from `templates/08-project-CLAUDE.md`, populated with project-specific context
3. Create a final `debate-log.md` summary of key decisions and rejected alternatives
4. Package all files in `projects/[project-slug]/`

**Output**: Complete `projects/[project-slug]/` folder ready for a dev team

**Gate**: All 8 prior artifacts complete. CLAUDE.md generated and reviewed.

---

## Revalidation

Projects don't exist in a vacuum. Company vision shifts, product principles get refined, target markets narrow or expand, and this workflow itself evolves. When inputs change after a project has started, use `/revalidate [project]` to assess impact and replay affected steps.

**How it works**: The bot uses `git diff` to compare `company/`, `workflows/`, `templates/`, and `personas/` between the commit when the project was last touched and `HEAD`. It maps each change to the pipeline steps that consume that input, then produces an impact assessment with a recommended replay point.

**Four change types**:

| Change type | What it means | What the bot does |
|---|---|---|
| **Company context** (vision, principles, target market) | Strategic inputs have shifted — project assumptions may no longer hold | Impact assessment → replay from earliest affected step with full debates |
| **Personas** (questions, red lines, debate style) | How debates are run has changed — existing debate conclusions may differ under updated lenses | Re-run debates at steps where the changed persona is active (see "When active" in Personas table) |
| **Workflow** (pipeline process, debate protocol) | Process rules changed — existing steps may have been run under old rules | Flag which steps were run under old rules; recommend re-running if the change is material |
| **Templates** (artifact structure) | Artifact format evolved — existing artifacts may be missing new sections | Identify missing sections → offer to backfill without re-running debates (template drift) |
| **AI capability event** (frontier model release, capability jump in a relevant domain) | The AI replication line has moved — products previously above the line may now be below it | Re-run the AI displacement risk assessment in Step 2.3 for any active project in the affected category. If the product is now below the line, treat as a hard revalidation: replay from Step 2 with DA going first. This is not a maintenance task — it is a strategic alert. |

**What's never overwritten**:
- **Demand validation results** (Step 2.5) — real-world data is preserved; flag if the changed context means the wrong question was tested
- **Shark Tank verdict** (Step 2.7) — human decisions are preserved; recommend re-presenting to the panel if revalidation suggests the verdict may not hold

**Revalidation is logged** in `debate-log.md` with trigger, replay scope, and key changes in output.

See `.claude/commands/revalidate.md` for the full process.

---

## Pipeline Status Tracking

Every project has a `status.json` file in its project folder. This is the machine-readable source of truth consumed by the site app to show pipeline progress across the portfolio. It is created at `/new-project` and updated at every gate transition, step advance, and `/status` call.

### Status Schema

```json
{
  "project_name": "string",
  "project_slug": "string",
  "current_step": "string (e.g. '2.7')",
  "current_step_name": "string (e.g. 'Shark Tank Gate')",
  "next_step": "string | null",
  "next_step_name": "string | null",
  "status": "active | awaiting-human | paused | parked | killed | complete",
  "status_reason": "string (one sentence; empty string if no special context needed)",
  "updated_at": "YYYY-MM-DD",
  "scorecard": {
    "filters": {
      "margin": "pass | fail | null",
      "buildable": "pass | fail | null",
      "wedge": "pass | fail | null"
    },
    "dimensions": {
      "demand_confidence": "1–5 | null",
      "strategic_leverage": "1–5 | null",
      "revenue_velocity": "1–5 | null",
      "competitive_window": "1–5 | null"
    },
    "min_score": "number | null",
    "total_score": "number | null",
    "classification": "strong | conditional | weak | null",
    "scorecard_updated_at": "YYYY-MM-DD | null"
  }
}
```

**Scorecard field notes:**
- All `scorecard` fields are `null` until Step 2.3 runs
- `filters` reflect the three binary gates from `docs/scorecard.md` — any `fail` triggers a `killed` or `parked` status
- `dimensions` reflect the four 1–5 strategic dimensions; see `docs/scorecard.md` for anchors
- `min_score` and `total_score` are derived from `dimensions` — used for portfolio ranking
- `classification` maps to the Step 2.3 gate result: `strong` (all filters pass, no dimension below 2), `conditional` (filters pass but a key assumption remains), or `weak` (any filter fails)
- `scorecard_updated_at` tracks when scores last changed — updates at Step 2.3 (first population) and Step 2.5 (demand_confidence may update based on real signal)
- `scorecard` is part of `status.json` so the site app can surface portfolio rankings without reading `02.3-quick-business-case.md`

### Status Definitions

| Status | Meaning | Typical trigger |
|---|---|---|
| `active` | In progress, advancing normally | Default; set when any gate passes |
| `awaiting-human` | Blocked on human action — bot cannot advance without external input | Demand validation launched; Shark Tank memo sent to panel; action pack for unresolved conditions handed off |
| `paused` | Temporarily halted by team decision — no external blocker | Team explicitly requests a pause |
| `parked` | Deprioritized; not dead but not being worked — may be revisited | Conditional business case the team isn't ready to pursue; mild Shark Tank conditions the team defers |
| `killed` | Definitively closed — not to be restarted without entering as a new project | Hard DA blocker unresolved at Step 2; Step 2.3 Weak classification (any filter fails); Shark Tank No-go |
| `complete` | All pipeline steps done; dev package shipped | Step 9 gate passes |

### Status Transition Table

| Trigger | `status` | `current_step` | `next_step` | Notes on `status_reason` |
|---|---|---|---|---|
| `/new-project` — project folder created | `active` | `"1"` | `"2"` | `""` |
| Step 1 gate passes | `active` | `"1"` | `"2"` | `""` |
| Step 2 gate passes | `active` | `"2"` | `"2.3"` | `""` |
| Step 2 hard DA blocker, unresolved | `killed` | `"2"` | `null` | DA's specific blocker in one sentence |
| Step 2.3 classified Strong | `active` | `"2.3"` | `"2.5"` | `""` |
| Step 2.3 classified Conditional | `active` | `"2.3"` | `"2.5"` | The assumption demand validation must resolve |
| Step 2.3 classified Weak (any filter fails) | `killed` | `"2.3"` | `null` | Which filter(s) failed |
| Step 2.3 Weak but team chooses to park, not kill | `parked` | `"2.3"` | `null` | Why parked rather than killed |
| Demand validation action pack generated (Step 2.5 begins) | `awaiting-human` | `"2.5"` | `"2.7"` | `"Demand validation in progress"` |
| Step 2.5 results logged, gate passes | `active` | `"2.5"` | `"2.7"` | `""` |
| Shark Tank memo sent for panel review | `awaiting-human` | `"2.7"` | `"3"` | `"Awaiting Shark Tank panel verdict"` |
| Shark Tank panel: Go | `active` | `"2.7"` | `"3"` | `""` |
| Shark Tank panel: Go with conditions | `active` | `"2.7"` | `"3"` | `"Approved with conditions — see debate-log.md"` |
| Shark Tank panel: No-go | `killed` | `"2.7"` | `null` | Panel's stated reason (one sentence) |
| Step 3 gate passes | `active` | `"3"` | `"4"` | `""` |
| Step 4 gate passes | `active` | `"4"` | `"5"` | `""` |
| Step 5 gate passes | `active` | `"5"` | `"6"` | `""` |
| Step 6 gate passes | `active` | `"6"` | `"7"` | `""` |
| Step 7 gate passes | `active` | `"7"` | `"8"` | `""` |
| Step 8 gate passes | `active` | `"8"` | `"9"` | `""` |
| Step 9 complete | `complete` | `"9"` | `null` | `""` |
| Team explicitly pauses | `paused` | _(unchanged)_ | _(unchanged)_ | Reason for pause |
| Team explicitly parks | `parked` | _(unchanged)_ | `null` | Reason for parking |

### When to Write `status.json`

Write (create or overwrite) `status.json` whenever:
- `/new-project` creates the project folder
- `/status` is called — always refresh to reflect current state
- `/next-step` advances the pipeline
- `/finalize` marks a step complete
- A gate verdict is recorded (pass, fail, conditional)
- A project is set to `paused`, `parked`, or `killed`

If the current step is ambiguous (e.g. `debate-log.md` is incomplete), write best-effort JSON and set `status_reason` to explain the uncertainty. Never leave `status.json` absent.

### Human `/status` Output

When `/status` is called, also display the human-readable summary:

```
Project: [name]
Slug: [project-slug]
Status: [status]
Current step: [step number and name]
Completed steps: [list]
Outstanding conditions: [any unresolved conditions from debates or Shark Tank panel]
Outstanding questions: [any unresolved escalations requiring user input]
Next action: [specific thing that must happen to advance]
```
