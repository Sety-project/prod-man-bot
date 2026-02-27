---
title: POC Scope
---

# POC Scope

> **Pipeline**: Step 8 of 9\
> **Purpose**: Define the smallest buildable version that validates the core hypothesis. This is not an MVP — it's a learning artifact.\
> **Debate required**: All personas (most contested step)

---

## POC Purpose

**Project**: [Name]
**Core hypothesis to test**: [The single assumption this POC must validate or invalidate]

> If this POC can't be described in terms of a hypothesis test, the scope is wrong.

**Definition of success**: [What result would confirm the hypothesis?]
**Definition of failure**: [What result would invalidate it?]
**Time to run the test**: [How long after build do we need to observe results?]

---

## What's In

Include only what is strictly necessary to test the hypothesis.

| Feature / capability | Why it's in (link to hypothesis) | Acceptance criteria |
|---|---|---|
| [Item 1] | [Direct link to hypothesis test] | [How we know it works] |
| [Item 2] | | |

---

## What's Out

Be explicit. Scope creep kills POCs.

| Feature / capability | Why it's out |
|---|---|
| [Item from PRD that's deferred] | [e.g. "Not needed to test the hypothesis — can add post-validation"] |
| [Item] | |

---

## Concessions Accepted for POC

Things we're doing that we wouldn't do in production — and that's OK:

- [ ] [e.g. Hardcoded data instead of real database]
- [ ] [e.g. No error handling beyond core flow]
- [ ] [e.g. Deployed manually, no CI/CD]
- [ ] [e.g. No auth — using a secret URL instead]
- [ ] [e.g. Single user only — no multi-tenancy]

---

## User Test Plan

A POC with no users is a prototype, not a validation.

**Who will test this?**
- [Minimum number of users needed for meaningful signal]
- [How we'll recruit them — existing customers, founder network, etc.]

**What will we ask them to do?**
1. [Task 1 — mirrors the core user story]
2. [Task 2]

**What will we observe?**
- [ ] [Behaviour signal — e.g. "Did they complete the flow without help?"]
- [ ] [Verbal signal — e.g. "Would you pay for this?"]
- [ ] [Metric — e.g. "Time to complete task < 2 minutes"]

---

## Build Estimate

| Item | Estimated effort | Owner |
|---|---|---|
| [Item 1] | [hours/days] | |
| [Item 2] | | |
| **Total** | | |

**Hard limit**: [Max time/effort before we reassess the POC approach]

---

## Go / No-Go Criteria

After running the POC, we will make a go / no-go decision based on:

| Signal | Go threshold | No-go signal |
|---|---|---|
| [User behaviour metric] | [e.g. 4/5 users complete flow] | [e.g. fewer than 3 complete] |
| [User sentiment] | [e.g. 2+ users express willingness to pay] | |
| [Technical signal] | [e.g. core loop runs at acceptable speed] | |

---

## Debate Record

| Persona | Verdict | Key concern / Scope challenge |
|---|---|---|
| CPO | | |
| PM | | |
| UX | | |
| Tech Lead | | |

**Gate**: [ ] Single hypothesis stated [ ] User test plan defined [ ] All personas support [ ] Proceed to Step 9 approved
