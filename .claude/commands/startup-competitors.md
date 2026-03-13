Run deep competitive intelligence for the current project using its existing pipeline artifacts.

1. **Load project context** — identify the active project. If $ARGUMENTS specifies a project slug, use that; otherwise use the most recently modified project in `projects/`:
   - Read `projects/[slug]/01-idea-brief.md` — extract: one-liner, product shape, target user segment(s), analogy checks, key assumptions, strategic signals (AI replication test, embedded knowledge signal)
   - Read `projects/[slug]/02-problem-statement.md` — extract: precise problem statement, affected user profile, evidence table with confidence ratings, root cause analysis, problem scope (in/out), falsification conditions
   - Read `projects/[slug]/02.3-quick-business-case.md` if it exists — extract: market structure classification, Top 5 Competitors table (use as research seeds), MOAT analysis, our stated wedge sentence, AI displacement risk assessment

2. **Synthesise intake** — from the artifacts, derive the following without asking the user anything:
   - **Product category** (for search queries — derive from one-liner and product shape)
   - **Seed competitors** (from 02.3 competitors table if it exists; if not, discover from scratch in Wave A)
   - **Target user profile** (from idea-brief segments + problem-statement affected user — used to focus sentiment mining)
   - **Core hypothesis** (from problem-statement — defines what customer pain to look for in reviews and forums)
   - **Our stated wedge** (from 02.3 or idea-brief analogy section — defines the differentiation claim to validate or challenge through research)
   - **Known MOAT claims** (from 02.3 if exists — research should test, not just confirm these)

3. **Execute three research waves** — follow `workflows/competitive-research.md` for full protocol. Run all waves before synthesising:
   - **Wave A**: Competitor Profiles + Pricing Intelligence
   - **Wave B**: Customer Sentiment Mining
   - **Wave C**: GTM & Strategic Signals

4. **Synthesise and save deliverables** to `projects/[slug]/competitive-intel/`:
   - `competitors-report.md` — market concentration, strategic opportunities, competitor threat assessments, data gaps
   - `competitive-matrix.md` — feature comparison table; flag gaps where no competitor excels
   - `pricing-landscape.md` — tier structures, value metrics, whitespace, switching cost analysis
   - `battle-cards/[competitor-slug].md` — one file per competitor (see `workflows/competitive-research.md` for format)

5. **Flag pipeline impacts** — after saving deliverables:
   - If `02.3-quick-business-case.md` exists: compare research findings against the existing Top 5 Competitors and MOAT sections. State specific updates recommended (additions, corrections, confidence upgrades/downgrades). Do not automatically overwrite — flag for human review.
   - If `02.3` does not yet exist: confirm research is saved and ready as input when Step 2.3 runs.
   - Cross-reference any findings against open Devil's Advocate conditions in `debate-log.md`. Call out if research resolves or worsens any of them.

All claims must be tagged **[Data]**, **[Estimate]**, or **[Assumption]**. Surface data gaps explicitly rather than guessing. Do not fabricate metrics or quotes.
