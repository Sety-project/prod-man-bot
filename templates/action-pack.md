---
title: "Action Pack: [Title]"
---

# Action Pack: [Title]

> **Project**: [project-slug]\
> **Pipeline step**: [step number and name]\
> **Generated**: [date]\
> **Deadline**: [date — when results are needed to keep the pipeline moving]\
> **Time-box**: [duration, e.g. "1 week" / "2 weeks"] — if the team can't generate signal in this window, that's a data point, not a reason to extend. Every week in validation is a week off the build clock if the project gets greenlit.\
> **Mid-point check-in**: [date — halfway through time-box]\
> **Status**: Not started / In progress / Complete

---

## Objective

[One paragraph. What must the team accomplish in this action pack? State the specific question this work answers or the specific condition it resolves. Link it to the pipeline gate or condition it unblocks.]

---

## Context for the Team

[2–4 sentences of project context. The person executing these tasks may not have read the full debate log. Give them enough background to understand *why* they're doing this work, what the product is, and what the personas have flagged. Keep it tight — this is a briefing, not a summary of everything that's happened.]

---

## Tasks

> Tasks are listed in priority order — **start with Task 1**. If the team only has bandwidth for one task, do Task 1. The bot orders tasks by signal-per-hour: direct conversations and outreach almost always give better signal faster than landing pages or content. If early tasks give a clear answer, the remaining tasks may become unnecessary.

### Task 1: [Name]

| | |
|---|---|
| **Priority** | [1 — highest. Bot sets this based on expected signal-per-hour] |
| **Owner** | [name — leave blank for team to assign] |
| **Deadline** | [date] |
| **Purpose** | [What question does this task answer? What signal are we looking for?] |
| **Definition of done** | [Specific, measurable — not "do some research"] |

**Instructions**:

[Step-by-step instructions the bot generates, tailored to the project. Be specific — name the channels, draft the copy, write the outreach script. The team should be able to pick this up and execute without going back to the bot for clarification.]

1. [Step 1]
2. [Step 2]
3. [Step 3]

**Draft material** (if applicable):

> [Bot-generated copy, scripts, outreach templates, survey questions — whatever the team needs to execute. Clearly marked as drafts for the team to adapt.]

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Raw numbers: ___
- Key quotes / evidence: ___
- Surprises: ___

---

### Task 2: [Name]

| | |
|---|---|
| **Priority** | [2] |
| **Owner** | [name — leave blank for team to assign] |
| **Deadline** | [date] |
| **Purpose** | [What question does this task answer? What signal are we looking for?] |
| **Definition of done** | [Specific, measurable — not "do some research"] |

[Same structure as Task 1. Repeat for each task.]

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates that this action pack should help resolve. Pulled from `debate-log.md`.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 1 | [Condition text] | [Step X gate] | [name] | Open / Resolved | [How it was resolved, or blank] |
| 2 | | | | | |

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] [Criterion 1 — from the pipeline step's gate definition]
- [ ] [Criterion 2]
- [ ] All tasks have results recorded (even if the result is "no signal")
- [ ] All conditions in the tracker above are either resolved or escalated with a stated reason

**If gate criteria are not met**: Do not force it. Record what you found and escalate to the bot — weak signal is itself a signal and should be discussed before proceeding.

---

## Mid-Point Check-in

At the mid-point date above, check in with the bot — even if tasks are incomplete. Report:

- Which tasks are done, in progress, or not started
- Any early signal (positive or negative) from completed tasks
- Any blockers or surprises

The bot will assess whether:
- Signal is already strong enough to proceed early (no need to finish remaining tasks)
- The approach needs adjusting (e.g. pivot from landing page to outreach)
- The pack is on track and should continue as planned

**Don't wait until the deadline to surface problems.** If Task 1 gives a clear "no" signal after two days, the team should know immediately — not after two weeks of landing page work.

---

## Handback

When this action pack is complete (or the deadline is reached), bring the results back to the bot (paste them or point to this file). The bot will:

1. Log the results in `debate-log.md`
2. Assess whether the gate criteria are met
3. Either advance the pipeline or flag what's missing
4. If the time-box expired without meeting gate criteria, the bot will assess whether the lack of signal is itself a finding — and whether to adjust, extend (with explicit justification), or escalate

---

_Generated by PM Bot from `templates/action-pack.md`_
