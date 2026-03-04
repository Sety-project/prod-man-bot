---
title: Pipeline Status Tracking
---

# Pipeline Status Tracking

Every project has a `status.json` file in its project folder. This is the machine-readable source of truth consumed by the site app to show pipeline progress across the portfolio. It is created at `/new-project` and updated at every gate transition, step advance, and `/status` call.

---

## Status Schema

```json
{
  "project_name": "string",
  "project_slug": "string",
  "current_step": "string (e.g. '2.7')",
  "current_step_name": "string (e.g. 'Shark Tank Gate')",
  "next_step": "string | null",
  "next_step_name": "string | null",
  "status": "active | awaiting-human | paused | parked | killed | complete",
  "status_reason": "string (one sentence; empty string if no special context needed)",
  "updated_at": "YYYY-MM-DD",
  "scorecard": {
    "filters": {
      "margin": "pass | fail | null",
      "buildable": "pass | fail | null",
      "wedge": "pass | fail | null"
    },
    "dimensions": {
      "demand_confidence": "1–5 | null",
      "strategic_leverage": "1–5 | null",
      "revenue_velocity": "1–5 | null",
      "competitive_window": "1–5 | null",
      "capital_efficiency": "1–5 | null",
      "competitive_intensity": "1–5 | null"
    },
    "conviction": {
      "demand_confidence": "high | medium | low | insufficient | null",
      "strategic_leverage": "high | medium | low | insufficient | null",
      "revenue_velocity": "high | medium | low | insufficient | null",
      "competitive_window": "high | medium | low | insufficient | null",
      "capital_efficiency": "high | medium | low | insufficient | null",
      "competitive_intensity": "high | medium | low | insufficient | null"
    },
    "min_score": "number | null",
    "total_score": "number | null",
    "classification": "strong | conditional | weak | null",
    "conviction_adjustment": "boolean | null",
    "scorecard_updated_at": "YYYY-MM-DD | null"
  }
}
```

**Scorecard field notes:**
- All `scorecard` fields are `null` until Step 2.3 runs
- `filters` reflect the three binary gates from `docs/scorecard.md` — any `fail` triggers a `killed` or `parked` status
- `dimensions` reflect the six 1–5 strategic dimensions; see `docs/scorecard.md` for anchors
- `conviction` records the evidence quality alongside each dimension score — `insufficient` means the bot explicitly cannot assess this reliably
- `conviction_adjustment` is `true` if the classification was downgraded one level due to 2+ Low or any Insufficient conviction ratings
- `min_score` and `total_score` are derived from `dimensions` — used for portfolio ranking
- `classification` maps to the Step 2.3 gate result: `strong` (all filters pass, no dimension below 2, no conviction adjustment), `conditional` (filters pass but a key assumption remains, OR conviction adjustment applied), or `weak` (any filter fails)
- `scorecard_updated_at` tracks when scores last changed — updates at Step 2.3 (first population) and Step 2.5 (demand_confidence may update based on real signal)
- `scorecard` is part of `status.json` so the site app can surface portfolio rankings without reading `02.3-quick-business-case.md`

---

## Status Definitions

| Status | Meaning | Typical trigger |
|---|---|---|
| `active` | In progress, advancing normally | Default; set when any gate passes |
| `awaiting-human` | Blocked on human action — bot cannot advance without external input | Demand validation launched; Shark Tank memo sent to panel; action pack for unresolved conditions handed off |
| `paused` | Temporarily halted by team decision — no external blocker | Team explicitly requests a pause |
| `parked` | Deprioritized; not dead but not being worked — may be revisited | Conditional business case the team isn't ready to pursue; mild Shark Tank conditions the team defers |
| `killed` | Definitively closed — not to be restarted without entering as a new project | Hard DA blocker unresolved at Step 2; Step 2.3 Weak classification (any filter fails); Shark Tank No-go |
| `complete` | All pipeline steps done; dev package shipped | Step 9 gate passes |

---

## Status Transition Table

| Trigger | `status` | `current_step` | `next_step` | Notes on `status_reason` |
|---|---|---|---|---|
| `/new-project` — project folder created | `active` | `"1"` | `"2"` | `""` |
| Step 1 gate passes | `active` | `"1"` | `"2"` | `""` |
| Step 2 gate passes | `active` | `"2"` | `"2.3"` | `""` |
| Step 2 hard DA blocker, unresolved | `killed` | `"2"` | `null` | DA's specific blocker in one sentence |
| Step 2.3 classified Strong | `active` | `"2.3"` | `"2.5"` | `""` |
| Step 2.3 classified Conditional | `active` | `"2.3"` | `"2.5"` | The assumption demand validation must resolve |
| Step 2.3 classified Weak (any filter fails) | `killed` | `"2.3"` | `null` | Which filter(s) failed |
| Step 2.3 Weak but team chooses to park, not kill | `parked` | `"2.3"` | `null` | Why parked rather than killed |
| Demand validation action pack generated (Step 2.5 begins) | `awaiting-human` | `"2.5"` | `"2.7"` | `"Demand validation in progress"` |
| Step 2.5 results logged, gate passes | `active` | `"2.5"` | `"2.7"` | `""` |
| Shark Tank memo sent for panel review | `awaiting-human` | `"2.7"` | `"3"` | `"Awaiting Shark Tank panel verdict"` |
| Shark Tank panel: Go | `active` | `"2.7"` | `"3"` | `""` |
| Shark Tank panel: Go with conditions | `active` | `"2.7"` | `"3"` | `"Approved with conditions — see debate-log.md"` |
| Shark Tank panel: No-go | `killed` | `"2.7"` | `null` | Panel's stated reason (one sentence) |
| Step 3 gate passes | `active` | `"3"` | `"4"` | `""` |
| Step 4 gate passes | `active` | `"4"` | `"5"` | `""` |
| Step 5 gate passes | `active` | `"5"` | `"6"` | `""` |
| Step 6 gate passes | `active` | `"6"` | `"7"` | `""` |
| Step 7 gate passes | `active` | `"7"` | `"8"` | `""` |
| Step 8 gate passes | `active` | `"8"` | `"9"` | `""` |
| Step 9 complete | `complete` | `"9"` | `null` | `""` |
| Team explicitly pauses | `paused` | _(unchanged)_ | _(unchanged)_ | Reason for pause |
| Team explicitly parks | `parked` | _(unchanged)_ | `null` | Reason for parking |

---

## When to Write `status.json`

Write (create or overwrite) `status.json` whenever:
- `/new-project` creates the project folder
- `/status` is called — always refresh to reflect current state
- `/next-step` advances the pipeline
- `/finalize` marks a step complete
- A gate verdict is recorded (pass, fail, conditional)
- A project is set to `paused`, `parked`, or `killed`

If the current step is ambiguous (e.g. `debate-log.md` is incomplete), write best-effort JSON and set `status_reason` to explain the uncertainty. Never leave `status.json` absent.

---

## Human `/status` Output

When `/status` is called, also display the human-readable summary:

```
Project: [name]
Slug: [project-slug]
Status: [status]
Current step: [step number and name]
Completed steps: [list]
Outstanding conditions: [any unresolved conditions from debates or Shark Tank panel]
Outstanding questions: [any unresolved escalations requiring user input]
Next action: [specific thing that must happen to advance]
```
