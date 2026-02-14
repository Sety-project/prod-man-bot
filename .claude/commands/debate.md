Run a full persona debate on the following artifact: $ARGUMENTS

The argument is either a file path (e.g. `projects/my-project/02-problem-statement.md`) or a description of which artifact to debate.

1. Read the specified artifact in full.
2. Identify which pipeline step this artifact belongs to and which personas are relevant (see `workflows/debate-protocol.md` partial debates table).
3. Run the debate following `workflows/debate-protocol.md`:
   - If this is a Step 2, 5, or 8 artifact: Devil's Advocate goes first. If DA verdict is Blocked, surface the blocker and do not continue until resolved.
   - Then each relevant persona gives their perspective (2–4 sentences + Verdict).
   - End with a Synthesis section that resolves tensions and states a clear recommendation.
4. Log the debate record to `debate-log.md` in the project folder.
5. If the debate results in required changes to the artifact, apply them and output the revised version.

Make tensions visible. Do not paper over genuine disagreements with vague synthesis.
