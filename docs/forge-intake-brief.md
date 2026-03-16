---
title: FORGE Intake Brief
---

# FORGE Intake Brief

## What It Is

The FORGE Intake Brief is a structured synthesis document generated after Step 2.3 (Quick Business Case) passes and before Step 2.5 (Demand Validation) begins. It packages everything the bot has analysed — problem, competitive position, revenue path, validation approach, and kill criteria — into a single decision document that a human owner reviews and approves.

The document has a specific job: force an explicit go/no-go decision on validation before anyone does any work.

---

## Why It Exists

After Step 2.3, the bot has a solid analysis. But that analysis is spread across three separate artifacts (`01-idea-brief.md`, `02-problem-statement.md`, `02.3-quick-business-case.md`). The team needs to commit bandwidth to demand validation — and that's a human decision that should be made consciously, not just by calling `/next-step` and having things happen.

The FORGE brief solves two failure modes:

**Failure mode 1 — Vague validation runs**
Teams start demand validation without being specific about what signal they're looking for or what would cause them to stop. They run for 3–4 weeks, get weak or ambiguous signal, and either convince themselves it's enough or can't make a clean no-go call. A signed forge brief forces pre-commitment: specific success threshold, specific kill criteria, specific deadline.

**Failure mode 2 — No named prospects**
Teams validate "the market" in the abstract — LinkedIn posts, generic landing pages, cold outreach to unknown contacts. The forge brief requires naming 5–10 specific realistic prospects before validation is approved. If you can't name anyone, that's a finding, not a gap to paper over.

---

## Where It Sits in the Pipeline

```
Step 2.3  Quick Business Case    → Bot generates business case, classifies Strong/Conditional/Weak
/forge                           → Bot synthesises Steps 1–2.3 into FORGE brief; human fills named
                                   prospects + signs off
Step 2.5  Demand Validation      → Triggered by Approved verdict in forge brief
```

The forge brief does not replace any existing gate. Step 2.3 still has its own binary filters (Margin / Buildable / Wedge). Step 2.7 (Shark Tank) is still required and cannot be skipped. The forge brief is the human checkpoint between bot analysis and human action.

---

## Who Fills In What

The bot generates everything it can from pipeline artifacts:

| Section | Source |
|---|---|
| Hypothesis | Step 1 idea brief + Step 2.3 revenue model |
| ICP / buyer / segment | `company/target-market.md` + Step 1 |
| Problem & alternatives | Step 2 problem statement + Step 2.3 competitive landscape |
| Differentiation | Step 2.3 wedge + MOAT assessment |
| Smallest testable artifact | Step 2.3 Tech Lead prototype assessment |
| Signal type + threshold | Step 2.3 technique recommendation mapped to signal taxonomy |
| Time-box | Step 2.5 default (1–2 weeks); adjusted per product type |
| Kill criteria | Inverted success threshold + Step 2.3 Conditional conditions |
| Engineering complexity | Step 2.3 Tech Lead gut check |

The human fills in:

| Section | Why it's human-fill |
|---|---|
| Accountable Owner | Accountability requires a named person, not a role |
| Named prospects (5–10) | Bot cannot know your network or available contacts |
| Engineering DRI | Resourcing decisions are human calls |
| Decision | A human commits the team's time — the bot cannot do this |

---

## Signal Taxonomy

The FORGE brief uses a four-type signal taxonomy designed to distinguish signal quality, not just signal volume. Higher-quality signals require more commitment from the prospect and are harder to explain away.

| Signal type | What it means | Example |
|---|---|---|
| **Economic signal** | Someone paid or committed to pay before the product exists | Signed LOI, paid pilot, deposit |
| **Friction signal** | Someone went through institutional friction to engage | Security review initiated, procurement process started, legal review requested |
| **Engagement signal** | Someone changed their behaviour in the presence of the product | Repeat usage above threshold, task completion rate, unprompted return |
| **Strategic pull** | An external party is pulling you toward integration or distribution | Platform integration request, distribution partnership, white-label inquiry |

Economic signal > Friction signal > Engagement signal > Strategic pull in terms of conviction — though the right type depends on the product and buyer. A B2B product targeting enterprises may never get an LOI in 2 weeks, but procurement engagement is strong signal. A consumer tool needs engagement signal; LOIs are irrelevant.

The bot selects the primary signal type based on the product category, ICP, and Step 2.3 technique recommendation. The team can override with justification.

---

## Kill Criteria

Kill criteria are non-negotiable stop conditions defined before validation starts. They are not vague ("if it doesn't seem to be working") — they are specific observable facts ("zero responses from 10 outreach attempts after 5 business days").

Good kill criteria:
- Are stated as observable facts, not judgements
- Have a clear time component ("after X days" or "by [date]")
- Include secondary signals that catch failure modes the primary threshold misses

Bad kill criteria:
- "If demand signal is weak"
- "If we don't get enough signups"
- "If we can't find customers"

The bot generates kill criteria by inverting the success threshold and drawing from Step 2.3 conditions. The team can strengthen them but should not weaken them.

---

## The Escalation Rule

Any project classified 🔴 Heavy (validation requires infrastructure changes, smart contracts, regulatory design, major integrations, or cross-team coordination), or requiring more than 1 week of engineering effort for validation, must escalate to a pre-MVP review before validation begins. The forge brief should flag this and the Decision block cannot be Approved until the escalation is addressed.

This rule exists because Heavy validation runs often slip into premature product work. A "validation prototype" that takes 3 weeks is not a validation prototype — it's an MVP fragment. The escalation review ensures the team is conscious of what they're actually committing to.

---

## After Approval

When the forge brief Decision is marked Approved:

1. The accountable owner runs `/next-step` — the bot generates the Step 2.5 demand validation action pack
2. The action pack is saved to `projects/[project-slug]/actions/demand-validation.md`
3. The forge brief outcome is logged in `debate-log.md`
4. The project status is updated to `awaiting-human` (validation in progress)
5. The team executes the action pack within the time-box
6. When results are in, the team returns them to the bot, which logs them in `debate-log.md` and assesses the Step 2.5 gate

---

## Template

See [`templates/forge-intake-brief.md`](../templates/forge-intake-brief.md).

## Command

Run `/forge` after Step 2.3 passes to generate the brief for the current project.
