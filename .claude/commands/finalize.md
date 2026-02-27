Mark pipeline step $ARGUMENTS as complete and output the final artifact.

1. Identify the current project (most recently active in `projects/`).
2. Confirm the step number/name matches an existing pipeline step in `workflows/idea-to-poc.md`.
3. Check the gate criteria for that step:
   - Has the required debate been run and logged in `debate-log.md`?
   - Did all required personas reach Support or Conditional Support?
   - If Devil's Advocate was mandatory for this step: did they reach No blockers or Conditional (not Blocked)?
   - Are all stated conditions from the debate documented?
4. If gate criteria are NOT met: state what is missing and do not finalize.
5. If gate criteria ARE met:
   - Output the final version of the artifact for this step
   - Add a "Step [N] finalized — [date]" entry to `debate-log.md`
   - Update `projects/[project-slug]/status.json` following the Status Transition Table in `workflows/idea-to-poc.md` → Pipeline Status Tracking. If the gate verdict is `killed` or `parked`, set the status accordingly with a `status_reason`.
   - State what the next step is and what inputs it requires
6. For Step 2.7 (Shark Tank): finalization requires the human panel verdict to be recorded in the memo. The bot cannot finalize this step on its own — prompt the user to paste the panel's verdict first. On receiving a No-go verdict, set `status` to `killed` in `status.json`.

Step → Artifact mapping:
- Step 1 → `01-idea-brief.md`
- Step 2 → `02-problem-statement.md`
- Step 2.5 → demand validation entry in `debate-log.md`
- Step 2.3 → `02.3-quick-business-case.md`
- Step 2.7 → `02.7-shark-tank-memo.md` (requires human panel verdict)
- Step 3 → `03-user-stories.md`
- Step 4 → feasibility notes in `debate-log.md`
- Step 5 → `04-project-overview.md`
- Step 6 → `05-prd.md`
- Step 7 → `06-tech-spec.md`
- Step 8 → `07-poc-scope.md`
- Step 9 → `CLAUDE.md` + full artifact pack
