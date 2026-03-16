---
title: "CLAUDE.md: Prod-Man-Bot Validation Prototype"
---

# Prod-Man-Bot Validation Prototype

> **This is a throwaway validation prototype — not the product.**\
> Code does NOT carry forward to the main product pipeline. Disposability is intentional.\
> Any reuse decision must be made at Step 7 (Tech Spec) with explicit Tech Lead sign-off.

---

## What You're Building

A stateless web app that takes a product idea or investment thesis as text input, runs it through a condensed multi-persona AI debate via 5 sequential Anthropic API calls, and returns a formatted structured assessment document. No database, no auth, no persistence — each evaluation is independent and ephemeral.

**Core hypothesis**: Will a VP Product or investment analyst experience the multi-persona adversarial output and say "I want to keep using this" — demonstrating that the structured debate mechanic is valuable enough to pay for, not just interesting to read once?

---

## Context Files to Read First

Before writing any code, read these files:

1. `projects/prod-man-bot-saas/actions/prototype-spec.md` — **Start here.** Complete scope, stack, prompts, user flow, and 5-day build plan.
2. `projects/prod-man-bot-saas/actions/demand-validation.md` — The validation context this prototype serves. Understand what signals you're trying to generate.

No other pipeline artifacts apply to this prototype. Steps 3–8 of the main product pipeline have not been run — this prototype exists to generate demand signal before those steps begin.

---

## What Success Looks Like

**Primary success metric**: 3 internal users complete an evaluation without needing explanation.

A user should be able to:
1. Land on the page, read the headline, and immediately understand what to do
2. Paste 2–5 sentences describing a product idea or investment opportunity
3. Select their context (product idea / investment opportunity)
4. Submit and watch the 5-section evaluation stream in section-by-section
5. Read the full output and think: "I should run another one of these" or "I want to show this to my team"

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Deployment | Vercel (free tier sufficient) |
| LLM | Anthropic API — `claude-sonnet-4-6` |
| Streaming | Vercel AI SDK `streamText` or raw SSE |
| Styling | Tailwind CSS |
| State | None — fully stateless |
| Database | None |
| Auth | None |

**Only environment variable needed**: `ANTHROPIC_API_KEY`

---

## Architecture

```
/app
  /page.tsx              ← input form (ICP selector + text area + submit)
  /evaluate
    /route.ts            ← API route: receives input, runs pipeline, streams response
  /result
    /page.tsx            ← output page (renders streamed sections as they arrive)

/lib
  /pipeline.ts           ← pipeline logic: 5 sequential Anthropic API calls
  /prompts.ts            ← system prompts per persona per ICP type
```

---

## The Pipeline — 5 Sequential Prompts

Each prompt is a separate Anthropic API call. Output of each feeds into context of the next. Stream each response to the frontend as it completes.

**System prompt** (shared across all calls):
```
You are participating in a structured evaluation panel. Your role is [PERSONA].
The submission being evaluated is: "[USER INPUT]"
Context: This is [a product idea being evaluated for potential development /
an investment opportunity being evaluated for potential funding].
Be direct, specific, and honest. Do not be encouraging for its own sake.
```

**Prompt 1 — Devil's Advocate** (ICP-agnostic):
```
As Devil's Advocate, your job is to find the problems before the team commits.
Surface the 3 most serious risks, blockers, or blind spots in this submission.
For each: state the risk clearly, explain why it matters, and ask the specific
question the team must answer before proceeding.
End with a verdict: No blockers / Conditional (state conditions) / Blocked (state why).
```

**Prompt 2 — CPO / Investor** (ICP-specific):
```
[Enterprise]: As CPO, evaluate this product idea on: strategic fit, market
opportunity, defensibility, and go-to-market viability. What's the strongest case
for building this? What's the biggest commercial risk? Verdict: Support /
Conditional / Oppose.

[VC]: As an experienced investor, evaluate this opportunity on: market size,
team/product fit, competitive positioning, and investment thesis. What's the
strongest case for investing? What would give you pause? Verdict: Interested /
Conditional / Pass.
```

**Prompt 3 — PM / Analyst** (ICP-specific):
```
[Enterprise]: As PM, evaluate whether the user problem is real and specific,
whether the proposed solution addresses it, and what requirements are unclear or
missing. What do we not know yet that we must know before building? Verdict:
Support / Conditional / Oppose.

[VC]: As an investment analyst, evaluate whether the problem this startup
solves is real and significant, whether their solution is differentiated, and
what due diligence questions remain unanswered. Verdict: Support / Conditional /
Oppose.
```

**Prompt 4 — Tech Lead** (ICP-agnostic):
```
Evaluate the technical feasibility of this submission. Is it buildable? What's
the complexity? What's the biggest technical risk or unknown? What would you
spike before committing? T-shirt size: S / M / L. Feasibility: Yes / Stretch / No.
```

**Prompt 5 — Synthesis** (ICP-agnostic):
```
Based on the panel debate above, produce a synthesis: (1) The 2–3 most important
findings from the debate. (2) A recommendation: proceed / proceed with conditions /
do not proceed. (3) If conditional: the 2–3 specific conditions that must be
resolved first. Be concise. The panel has spoken — your job is to resolve tensions
and give a clear direction.
```

**ICP flag**: Only Prompts 2 and 3 differ between `icpType: "enterprise"` and `icpType: "vc"`. Prompts 1, 4, and 5 are identical. One flag in `prompts.ts` handles the switch.

---

## User Flow

```
[Home page]
Headline: "Run a structured evaluation. Free."
Subhead: "Describe a product idea or investment opportunity.
          An AI panel debates it and returns a structured assessment."

[ Text area — "What are you evaluating?" ]
[ Radio: ○ A product idea   ○ An investment opportunity ]
[ Button: Run evaluation → ]

    ↓

[Processing — same page or new route]
"Your evaluation is running."
"5 experts are reviewing your submission."
[ Streaming output renders here as each section arrives ]

    ↓

[Output document]
## Devil's Advocate
## CPO / Investor Perspective
## PM / Analyst Perspective
## Tech Lead Perspective
## Synthesis

---
[ Feedback prompt ]
"Was this useful? Would you use this again?"
[ Tally/Typeform link or email address ]
```

---

## Implementation Order

### Day 1 — Scaffold + Deploy
- [ ] `npx create-next-app prototype --typescript --tailwind --app`
- [ ] Add `@anthropic-ai/sdk` and Vercel AI SDK
- [ ] Deploy empty app to Vercel (confirm pipeline before writing pipeline code)
- [ ] Build input form: text area + ICP radio + submit button

**Done when**: Empty form deploys to Vercel without errors.

### Day 2 — Pipeline Core
- [ ] Create `lib/prompts.ts` — all 5 persona prompts for both ICP variants
- [ ] Create `app/evaluate/route.ts` — API route running 5 sequential Anthropic calls
- [ ] Test prompts in Anthropic console first — iterate until output quality is right
- [ ] Wire form submission to API route; log raw output to console

**Done when**: Submitting the form logs a complete 5-section evaluation to the console.

**Prompt quality bar** (before Day 3 — do not proceed until met):
- Specific to the input (not generic boilerplate)
- Written in the persona's voice (DA is blunt; CPO is commercial; PM is precise)
- Noticeably different from what Claude.ai gives on the same prompt freeform

### Day 3 — Streaming Output
- [ ] Wire API route to stream responses (Vercel AI SDK `streamText` or raw SSE)
- [ ] Render output sections on page as they arrive
- [ ] Format output: clear persona headers, readable typography, no raw markdown
- [ ] Add loading state: "Your evaluation is running. 5 experts are reviewing..."

**Done when**: Submit → watch sections stream in → readable formatted output.

### Day 4 — ICP Variants + Feedback Prompt
- [ ] Confirm ICP selector switches Prompts 2 and 3 correctly
- [ ] Test both variants with same input — output should be noticeably different in framing
- [ ] Add feedback prompt: "Was this useful? Would you use this again?" + link
- [ ] Create Tally/Typeform with 3 questions: (1) Useful? 1–5, (2) Use again? yes/no/maybe, (3) What would you change?

**Done when**: Both ICP variants work; feedback prompt visible; form captures responses.

### Day 5 — Internal Testing + Deploy to Secret URL
- [ ] Run 3 evaluations — different ideas, both ICP types
- [ ] Give URL to 3 people who haven't used prod-man-bot before (no explanation)
- [ ] Fix anything that causes confusion
- [ ] Confirm URL is not indexed (no robots.txt allow, no public link from indexed page)

**Done when**: 3 internal users complete an evaluation without needing explanation.

---

## Definition of Done

The prototype is done when:
- [ ] User submits input and receives output within 3 minutes on a normal connection
- [ ] All 5 persona sections appear with clear labelling
- [ ] Output is readable without explaining the format to the user
- [ ] ICP selector produces noticeably different output between enterprise and VC framing
- [ ] Feedback prompt is visible after output loads
- [ ] Page works on Chrome desktop without errors
- [ ] 3 internal non-prod-man-bot users complete an evaluation without instruction

---

## What's Out of Scope

Do not build:

- Authentication / login
- Saving / loading evaluations
- Multiple concurrent evaluations
- Email capture / waitlist form
- Billing / Stripe
- Analytics / tracking
- Error handling beyond "try again"
- Mobile optimisation
- Copy / share / export buttons
- Multiple evaluation templates
- Custom personas
- Chat / revision / follow-up
- Rate limiting

If you're unsure whether something is worth building, ask: "Does this help the user experience the debate mechanic?" If no, skip it.

---

## Key Decisions Made

| Decision | Rationale | Alternatives rejected |
|---|---|---|
| 5 sequential API calls (not parallel) | Each persona's output feeds into the next as running debate context — parallelising would lose the adversarial chain | Parallel calls (loses debate coherence) |
| Stream section-by-section as each call completes | 90–180 second wait is acceptable if user reads while later sections generate; the live streaming IS the experience | Buffer full response then display (poor UX for long wait) |
| ICP difference is Prompts 2 and 3 only | Devil's Advocate and Tech Lead ask the same questions regardless of context; CPO/PM framing is what changes | Full prompt divergence per ICP (unnecessary complexity) |
| No database | Prototype tests the debate mechanic value, not persistence; stateless eliminates all infra complexity | SQLite or Supabase (out of scope for validation) |
| Vercel + Next.js 14 App Router | Zero-config deploy, built-in API routes, team familiar; API routes handle SSE cleanly | Standalone Express server (more setup, no benefit at this scale) |
| Throwaway — does not carry forward | Code quality irrelevant to validation hypothesis; carrying it forward risks anchoring the real product build on prototype shortcuts | Reuse decision deferred to Step 7 (Tech Spec) with Tech Lead sign-off |

---

## Handling Latency

Five sequential API calls = 90–180 seconds total. This is acceptable because:
1. The UI shows something is happening immediately on submit
2. Output streams section-by-section — user reads while later sections generate
3. The wait is framed as "the panel is deliberating" — not a loading spinner

Do not try to optimise the latency for the prototype. Fix the framing instead.

---

_Generated by Product Manager Bot_\
_Prototype spec: `projects/prod-man-bot-saas/actions/prototype-spec.md`_\
_Demand validation context: `projects/prod-man-bot-saas/actions/demand-validation.md`_\
_Generated: 2026-03-16_
