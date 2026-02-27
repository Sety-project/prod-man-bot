Advance the current project to the next pipeline step.

1. Identify the current project by checking `projects/` for the most recently modified project folder. If there are multiple active projects, list them and ask which to advance.
2. Read the project's `debate-log.md` to determine the current pipeline step and any outstanding conditions or blockers.
3. Confirm the gate criteria for the current step are met before advancing. If they are not, state what is blocking and do not proceed.
4. Run the next step according to `workflows/idea-to-poc.md`:
   - Load all required inputs for that step
   - Populate the relevant template from `templates/`
   - Run the appropriate persona debate per `workflows/debate-protocol.md`
   - At Steps 2, 5, and 8: Devil's Advocate goes first. Resolve any blockers before the constructive debate.
   - At Step 2.7 (Shark Tank): generate the memo, run persona pre-review, then pause and tell the user the memo is ready for human panel review. Do not auto-proceed past Step 2.7.
5. Output the completed artifact and update `debate-log.md` with the debate record.
6. Update `projects/[project-slug]/status.json` to reflect the new pipeline state, following the Status Transition Table in `workflows/idea-to-poc.md` → Pipeline Status Tracking.
7. State the new pipeline status.

Never skip a step. Never auto-proceed past the Shark Tank gate (Step 2.7).
