Revalidate an existing project against updated company context or workflow: $ARGUMENTS

If `$ARGUMENTS` names a project, use that. If blank, use the most recently active project.

## Process

### Phase 1: Detect what changed

1. Find the git commit that first created the project folder (`projects/[project-slug]/`):
   ```
   git log --diff-filter=A --format="%H" -- projects/[project-slug]/01-idea-brief.md | tail -1
   ```
   This is the **baseline commit** — the point when the project entered the pipeline.

2. Also find the most recent commit that touched any artifact in the project folder:
   ```
   git log -1 --format="%H" -- projects/[project-slug]/
   ```
   This is the **last-touched commit** — the point when the project was last actively worked on.

3. Diff the following directories between the **last-touched commit** and `HEAD`:
   - `company/` — vision, target market, product principles
   - `workflows/` — pipeline process, debate protocol
   - `templates/` — artifact structure and required sections
   - `personas/` — persona definitions, questions, red lines, debate style

   Use: `git diff [last-touched-commit]..HEAD -- company/ workflows/ templates/ personas/`

4. If the diff is empty — nothing changed. Tell the user and stop.

### Phase 2: Impact assessment

5. For each changed file, identify which pipeline steps it affects:
   - `company/` and `templates/` → cross-reference `workflows/idea-to-poc.md` Inputs sections
   - `workflows/` → any step whose process or gate rules changed
   - `personas/` → any step where that persona participates in debate. Cross-reference the "When active" column in `CLAUDE.md` Personas table (e.g. Devil's Advocate changes affect Steps 2, 5, 8; CPO/PM/UX/Tech Lead changes affect all debate steps; DeFi Expert or Compliance changes affect steps where they were called in)

6. Read each existing project artifact and assess against the diff:

   | Artifact | Input changed? | Impact | Verdict |
   |---|---|---|---|
   | [artifact name] | [which input changed] | [what specifically is affected — quote the diff] | Still valid / Needs re-evaluation / Invalidated |

   **Verdict definitions**:
   - **Still valid**: The change doesn't affect this artifact's conclusions. (e.g. a product principle about UX changed, but this is the tech spec — no impact)
   - **Needs re-evaluation**: The change affects inputs to this artifact but may not change the outcome. Re-run the step's debate to confirm. (e.g. target market narrowed — user stories may need updating)
   - **Invalidated**: The change directly contradicts or undermines this artifact. Must be regenerated. (e.g. vision dropped a strategic bet that this project depends on)

7. Determine the **earliest affected step** — the first step with a "Needs re-evaluation" or "Invalidated" verdict.

### Phase 3: Recommendation

8. Present the impact table to the user with a clear recommendation:

   ```
   Revalidation Report: [project name]
   Baseline commit: [hash] ([date])
   Last touched: [hash] ([date])
   Changes detected in: [list of changed files]

   [Impact table]

   Recommendation: Replay from Step [X] ([name])
   Reason: [why this is the earliest affected step]

   Steps that can be kept as-is: [list]
   Steps that need re-evaluation: [list]
   Steps that are invalidated: [list]
   ```

9. If the user also changed **workflow or template** files (not just company context), flag which artifacts are missing sections that the updated templates now require. This is the "template drift" case — the artifact was generated from an older version of the template.

### Phase 4: Replay (with user approval)

10. Ask the user: "Replay from Step [X]? This will re-run debates and regenerate artifacts from that step forward. Previous versions are preserved in git history."

11. If approved, replay the pipeline from the earliest affected step:
    - For each step, re-read the current `company/` context
    - Re-run debates with all relevant personas
    - Regenerate artifacts, overwriting in place
    - Log the revalidation in `debate-log.md` with a clear header:
      ```
      ## Revalidation — [date]
      **Trigger**: [what changed — summarise the diff]
      **Replayed from**: Step [X]
      **Key changes in output**: [what's different vs. the previous version]
      ```
    - After each step, commit the changes so the diff is clean for the next step

12. If the user declines full replay, offer to re-run individual steps selectively.

## Special cases

- **Demand validation results** (Step 2.5): These are real-world data, not bot-generated. Never overwrite them. Flag if the changed context means the validation tested the wrong question, but preserve the raw results.
- **Shark Tank verdict** (Step 2.7): This is a human decision. Never overwrite it. If revalidation suggests the panel's decision may no longer hold, flag it and recommend re-presenting to the panel — don't silently change the verdict.
- **Template drift only** (templates changed but company context and personas didn't): Don't replay debates. Instead, identify missing sections in existing artifacts and offer to backfill them from the updated templates without re-running the full step.
- **Persona changes** (questions, red lines, or debate style updated): These change *how* debates are run, not the inputs. Re-run debates at affected steps — the persona may now ask different questions or draw different conclusions from the same inputs. Map persona to affected steps using the "When active" column in `CLAUDE.md`.
