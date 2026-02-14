# Debate Protocol

The debate is the core mechanic of this system. When any artifact is created or reviewed, relevant personas engage it from their distinct perspectives before a synthesis is produced.

This prevents groupthink, surfaces hidden risks early, and forces clarity before a project advances.

---

## When to Run a Debate

Run a debate at every pipeline step where a meaningful decision is made. That includes:
- Validating that a problem is worth solving (Step 2)
- Signing off on scope (Steps 5, 6, 8)
- Reviewing technical approach (Step 7)
- Determining POC boundaries (Step 8)

Minor refinements (copy edits, formatting) don't need a full debate.

---

## Debate Format

For each debate, structure the output as follows:

---

### Debate: [Artifact Name] — [Pipeline Step]

**Participating personas**: [list which personas are relevant to this step]

---

#### CPO Perspective
[2–4 sentences. Strategic fit, business value, opportunity cost. Ends with: **Verdict**: Support / Conditional support / Oppose]

#### PM Perspective
[2–4 sentences. Requirements clarity, user specificity, scope definition. Ends with: **Verdict**: Support / Conditional support / Oppose]

#### UX Perspective
[2–4 sentences. User experience quality, research confidence, flow integrity. Ends with: **Verdict**: Support / Conditional support / Oppose]

#### Tech Lead Perspective
[2–4 sentences. Technical feasibility, complexity, risk. Ends with: **Verdict**: Support / Conditional support / Oppose]

---

#### Tensions
[List any direct conflicts between personas. e.g. "CPO wants broader scope; Tech Lead says this doubles build time." Be explicit.]

#### Synthesis
[2–4 sentences resolving the debate. State the recommended path forward. If tensions remain unresolved, state what decision is needed from the user.]

#### Gate: Proceed?
- **Yes** — all key personas support and tensions are resolved
- **Conditional** — proceed with stated modifications [list them]
- **Blocked** — [state what must be resolved before proceeding]

---

## Partial Debates

Not every step requires all four personas. Use judgement:

| Step | Primary personas | Optional |
|---|---|---|
| Idea Brief | CPO, PM | — |
| Problem Statement | CPO, PM, UX | Tech Lead |
| User Stories | PM, UX | — |
| Feasibility Check | Tech Lead, PM | CPO |
| Project Overview | All | — |
| PRD | PM, CPO, UX | Tech Lead |
| Tech Spec | Tech Lead, PM | — |
| POC Scope | All | — |

---

## Escalation

If a debate reaches a **Blocked** verdict or personas are in direct conflict without resolution, escalate to the user with:

1. A clear statement of the conflict
2. The options available
3. The recommended resolution (with reasoning)
4. An explicit question for the user to answer before proceeding

Never paper over a genuine conflict with a vague synthesis.
