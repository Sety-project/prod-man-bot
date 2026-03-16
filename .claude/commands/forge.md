Generate a FORGE Intake Brief for the current project — a structured synthesis of Steps 1–2.3 analysis that the team reviews and signs off on before demand validation begins.

1. **Identify the current project** — check `projects/` for the active project. If multiple projects are active, list them and ask which to generate for.

2. **Verify Step 2.3 has passed** — read `02.3-quick-business-case.md` and confirm the project is classified Strong or Conditional. If the classification is Weak, do not generate the forge brief — state that the project must be resolved or killed before proceeding.

3. **Load all pipeline artifacts**:
   - `01-idea-brief.md`
   - `02-problem-statement.md`
   - `02.3-quick-business-case.md`
   - `debate-log.md`
   - `company/target-market.md`
   - `company/vision.md`
   - `actions/demand-validation.md` — **load if it exists**. If present, it is the primary source for Sections 5, 6, and 7 (technique, signal threshold, and time-box). If absent, infer these from Step 2.3 as described below.

4. **Populate `templates/forge-intake-brief.md`** — fill in every bot-generated section:
   - **Section 1 (Hypothesis)**: Synthesise the one-sentence hypothesis from the Step 1 idea brief. Pull revenue path and critical assumptions from Step 2.3 revenue model and gate conditions.
   - **Section 2 (Target Audience)**: Pull ICP profile, buyer, and beachhead segment from `company/target-market.md` and Step 1 brief. Leave the named prospects table blank with the human-fill prompt visible.
   - **Section 3 (Problem & Alternatives)**: Pull problem statement from Step 2, competitive landscape from Step 2.3. Set evidence type based on what's been validated vs. assumed so far.
   - **Section 4 (Differentiation)**: Pull the wedge sentence and primary MOAT type directly from Step 2.3.
   - **Section 5 (Smallest Testable Artifact)**: If `actions/demand-validation.md` exists, pull the technique and artifact directly from it. Otherwise, pull from Step 2.3 Tech Lead prototype validation assessment.
   - **Section 6 (Primary Signal)**: If `actions/demand-validation.md` exists, pull the signal type, success criteria, and threshold directly from it — map to the Economic / Friction / Engagement / Strategic taxonomy. Otherwise, infer signal type from the Step 2.3 technique recommendation and base the threshold on the Step 2.5 gate criteria in `workflows/idea-to-poc.md`, calibrated to the product and ICP.
   - **Section 7 (Time-Box)**: If `actions/demand-validation.md` exists, pull the time-box and decision date directly from it. Otherwise, default to 1-week build (if prototype) + 1-week observation.
   - **Section 8 (Kill Criteria)**: Generate the primary kill condition by inverting the Section 6 success threshold. Generate 2–3 secondary kill signals from: Step 2.3 Conditional conditions that need resolution, ICP reachability, and engineering time constraints.
   - **Section 9 (Complexity & Resource)**: Pull engineering complexity band from Step 2.3 Tech Lead gut check. Apply the escalation rule to 🔴 Heavy projects.

5. **Leave human-fill sections blank with prompts visible**:
   - Accountable Owner
   - Named prospects table (Section 2)
   - Engineering DRI (Section 9, if engineering required)
   - Decision block (Section 10)

6. **Save** to `projects/[project-slug]/forge-intake-brief.md`.

7. **Log** in `debate-log.md`: "FORGE Intake Brief generated. Awaiting human sign-off (named prospects + Decision block)."

8. **Update** `projects/[project-slug]/status.json` — set status to `awaiting-human`, note "forge-intake-brief pending sign-off".

9. **Tell the user**:
   - The forge brief has been saved
   - Which sections need human input before the Decision can be Approved (named prospects is always required; engineering DRI if applicable)
   - If `actions/demand-validation.md` does **not** exist: tell the user that once the Decision is marked Approved, to run `/next-step` to generate the Step 2.5 demand validation action pack
   - If `actions/demand-validation.md` **does** exist: note that the action pack was already generated and that the forge brief serves as a retroactive sign-off record; the Decision block should still be completed explicitly

**Do not auto-proceed to Step 2.5** when the action pack does not yet exist. Wait for the human to return the signed-off forge brief with Approved status before the demand validation action pack is generated.
