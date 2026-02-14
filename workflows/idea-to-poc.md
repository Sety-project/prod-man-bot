# Workflow: Idea to POC

This is the main pipeline. Every project follows these 9 steps in order. Each step has defined inputs, persona involvement, outputs, and a gate that must pass before the next step begins.

Reference `workflows/debate-protocol.md` for how to run debates.

---

## Step 1 — Idea Brief

**Purpose**: Transform a 1-line idea into a structured brief that frames the opportunity before any debate begins.

**Inputs**
- The raw idea (1 sentence from the user)
- `company/vision.md`
- `company/target-market.md`

**Process**
1. Restate the idea in one sentence
2. Expand into an initial brief using `templates/01-idea-brief.md`
3. Do NOT debate yet — just capture and expand

**Output**: `01-idea-brief.md` in the project folder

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
2. **Devil's Advocate goes first** — before the constructive debate begins, DA reviews the idea for category-level blockers: regulated space, platform risk, obvious legal exposure, operational impossibility. If DA raises a hard blocker, resolve it before proceeding to the full debate.
3. Run the **full constructive debate** (CPO, PM, UX, optional: Tech Lead) per `workflows/debate-protocol.md`
4. Revise based on debate synthesis
5. Surface any open questions requiring user input

**Output**: `02-problem-statement.md` in the project folder

**Gate**: DA raises no hard blockers. Constructive debate reaches Support or Conditional Support. CPO must not Oppose.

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

## Pipeline Status Tracking

When `/status` is called, display:

```
Project: [name]
Current step: [step number and name]
Completed steps: [list]
Outstanding questions: [any unresolved escalations]
Next action: [what needs to happen to advance]
```
