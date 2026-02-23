Generate a 2-slide stakeholder briefing from current pipeline artifacts: $ARGUMENTS

1. Identify the target project. If `$ARGUMENTS` names a project, use that. If blank, use the most recently active project in `projects/`.
2. Read all existing pipeline artifacts for that project (idea brief, problem statement, business case, demand validation results, shark tank memo, etc.) — only read what exists, skip what hasn't been generated yet.
3. Populate the briefing using `templates/stakeholder-briefing.md`. Every field must be pulled from existing artifacts — do not generate new analysis.
4. If a field's source artifact doesn't exist yet (e.g. scorecard before Step 2.3 is complete), mark it as "Not yet available — pending Step X".
5. Save the output to `projects/[project-slug]/stakeholder-briefing.md`, overwriting any previous version.
6. Display the briefing to the user.

This is a projection of existing work, not new work. Keep it tight — if a CEO can't absorb it in 3 minutes, it's too long.
