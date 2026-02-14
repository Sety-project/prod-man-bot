All personas review the following file and surface issues: $ARGUMENTS

The argument is a file path relative to the project root (e.g. `projects/my-project/05-prd.md`).

1. Read the specified file in full.
2. Load all persona definitions from `personas/`.
3. Each persona reviews the file through their specific lens and surfaces issues, gaps, or concerns. Keep each persona's review to 3–6 bullet points — specific and actionable, not vague:
   - **Devil's Advocate**: regulatory/compliance exposure, scaling risks, GTM reality, worst-case scenarios
   - **CPO**: strategic fit, business model, defensibility, market sizing, competitive gaps
   - **PM**: requirements clarity, user specificity, scope completeness, missing edge cases
   - **UX**: user experience gaps, flow integrity, research confidence, missing empty states
   - **Tech Lead**: technical feasibility, architecture concerns, security risks, scope vs. timeline
4. After all personas have reviewed, output a **Priority Issues** summary — the top 3 issues across all personas that must be addressed before this artifact is used as input to the next step.
5. Do not synthesise away real tensions — if two personas disagree, surface the conflict explicitly.
