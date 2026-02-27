Start the PM pipeline for a new project idea: $ARGUMENTS

1. Load company context from `company/vision.md`, `company/target-market.md`, and `company/product-principles.md` before doing anything else.
2. Derive a short kebab-case project slug from the idea (e.g. "tokenised-gold-savings").
3. Create the project folder at `projects/[project-slug]/` with a `debate-log.md` file.
4. Create `projects/[project-slug]/status.json` with initial values: `status: "active"`, `current_step: "1"`, `current_step_name: "Idea Brief"`, `next_step: "2"`, `next_step_name: "Problem Statement"`, `status_reason: ""`, and today's date for `updated_at`. Set all `scorecard` fields to `null` — they are populated at Step 2.3. Follow the full schema in `workflows/idea-to-poc.md` → Pipeline Status Tracking.
5. Populate `projects/[project-slug]/01-idea-brief.md` from the template at `templates/01-idea-brief.md`.
6. Run the Step 1 debate: CPO and PM perspectives, following `workflows/debate-protocol.md`.
7. Output the completed `01-idea-brief.md` and state the pipeline status (Step 1 complete — ready for Step 2).

Do not skip the debate. Do not proceed to Step 2 without completing Step 1.
