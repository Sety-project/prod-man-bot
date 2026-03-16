---
title: "Prototype Spec: Prod-Man-Bot Validation Prototype"
---

# Prototype Spec: Prod-Man-Bot Validation Prototype

> **Scope**: Throwaway validation prototype ONLY — not the product build\
> **Disposability rule**: This code does NOT carry forward to Steps 3–8 of the main product pipeline. Any reuse decision happens at Step 7 (Tech Spec) with explicit Tech Lead sign-off.\
> **Time-box**: 5 working days to build + 2 days of internal testing before external exposure\
> **Deadline**: 2026-03-23 (deployed and internally tested)\
> **Covers**: Condensed Steps 5–8 scoped to this prototype only

---

## Step 5 (Prototype): What We're Building and Why

**One sentence**: A stateless web app that takes a product idea or investment thesis as text input, runs it through a condensed multi-persona AI debate, and returns a formatted structured assessment document.

**The single hypothesis being tested**: Will a VP Product or investment analyst experience the multi-persona adversarial output and say "I want to keep using this" — demonstrating that the structured debate mechanic is valuable enough to pay for, not just interesting to read once?

**What "done" looks like from the user's perspective**:
1. Land on a simple page with a text input
2. Describe a real idea or investment opportunity (2–5 sentences)
3. Wait 90–180 seconds while the AI panel debates it
4. Read a structured assessment: Devil's Advocate challenges → CPO view → PM view → Tech Lead view → Synthesis + recommendation
5. Think: "I should run another one of these" or "I want to show this to my team"

**What this is NOT**:
- Not a demo of the full 9-step product pipeline
- Not an MVP — no auth, accounts, billing, or persistence
- Not the codebase that will become the product
- Not a polished product experience — rough is fine as long as the core output is compelling

**Success metrics** (from demand-validation.md):
- Task completion: users finish reading the full output
- Repeat intent: "can I run another one?" or "can I keep using this?"
- Sharing: forwarding the output to a colleague unprompted
- "This is what I was building with [other tool]" — recognition signal

---

## Step 6 (Prototype): Scope and Requirements

### In scope

| Feature | Why it's in | Acceptance criterion |
|---|---|---|
| Text input form | Core entry point | User can paste 2–5 sentences; no character limit warning needed |
| ICP selector | Enables dual-ICP test | Two options: "Product idea" / "Investment opportunity" — changes system prompt |
| Pipeline execution | The product | Runs 5 sequential persona prompts against the input; returns structured output |
| Streaming output | Makes the wait bearable and demonstrates the debate mechanic live | Each persona section appears as it completes; user sees the debate unfold in real time |
| Formatted output document | The value deliverable | Output is structured with clear persona headers, not a wall of text |
| Feedback prompt | Captures demand signal | Single question at end: "Was this useful? Would you use this again?" with email/form link |
| Secret URL deployment | Required for external testing | Accessible via URL, no index page, no SEO |

### Explicitly out of scope (do not build these)

| Feature | Reason excluded |
|---|---|
| Authentication / login | Not needed to test the hypothesis; adds 1–2 days build time |
| Saving / loading evaluations | No persistence required to test core value prop |
| Multiple concurrent evaluations | One at a time is fine for prototype |
| Email capture / waitlist form | Separate step; don't conflate validation with lead gen |
| Billing / Stripe | Not testing payment — testing value |
| Analytics / tracking | Manual observation is sufficient for prototype |
| Error handling beyond "try again" | Rough edges acceptable; full error states are product work |
| Mobile optimisation | Design partners will test on desktop |
| Copy/share/export buttons | Interesting but not core to the hypothesis |
| Multiple evaluation templates | One pipeline per ICP is sufficient |
| Custom personas | Fixed persona set only |
| Chat / revision / follow-up | One-shot evaluation; no back-and-forth |
| Rate limiting | Trust the design partners; add if needed post-launch |

### User flow (complete)

```
[Home page]
Headline: "Run a structured evaluation. Free."
Subhead: "Describe a product idea or investment opportunity.
          An AI panel debates it and returns a structured assessment."

[ Text area — "What are you evaluating?" ]
[ Radio: ○ A product idea   ○ An investment opportunity ]
[ Button: Run evaluation → ]

    ↓

[Processing page — same page or new route]
"Your evaluation is running."
"5 experts are reviewing your submission."
[ Streaming output renders here as each section arrives ]

    ↓

[Output document — structured sections]
## Devil's Advocate
[adversarial challenge — risks, blockers, hard questions]

## CPO / Investor Perspective
[strategic/commercial view]

## PM / Analyst Perspective
[user/market view]

## Tech Lead Perspective
[feasibility view]

## Synthesis
[recommendation + key conditions]

---
[ Feedback prompt ]
"Was this useful? Would you use this again?"
[ Short Tally/Typeform link or email address ]
```

### Acceptance criteria

- [ ] User submits input and receives output within 3 minutes on a normal connection
- [ ] All 5 persona sections appear in the output with clear labelling
- [ ] Output is readable without explaining the format to the user
- [ ] ICP selector produces noticeably different output (enterprise evaluation vs. investment evaluation language)
- [ ] Feedback prompt is visible after output loads
- [ ] Page works on Chrome desktop without errors
- [ ] 3 internal non-prod-man-bot users can complete an evaluation without instruction

---

## Step 7 (Prototype): Technical Decisions

### Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | Next.js 14 (App Router) | Team knows it; fast deploy to Vercel; API routes built in |
| Deployment | Vercel | Zero-config, instant deploys, free tier sufficient |
| LLM | Anthropic API (`claude-sonnet-4-6`) | Best output quality for structured analysis; team already has API access |
| Streaming | Vercel AI SDK (`useChat` / `streamText`) or raw SSE | Built for exactly this pattern; handles streaming cleanly |
| Styling | Tailwind CSS | Fast; no design system needed; output readability is all that matters |
| State | None — fully stateless | Each evaluation is independent; no DB, no session |
| Storage | None | Outputs are not saved; no persistence layer |

### Architecture (minimal)

```
/app
  /page.tsx              ← input form (ICP selector + text area + submit)
  /evaluate
    /route.ts            ← API route: receives input, runs pipeline, streams response
  /result
    /page.tsx            ← output page (renders streamed sections as they arrive)

/lib
  /pipeline.ts           ← the pipeline logic: 5 sequential Anthropic API calls
  /prompts.ts            ← system prompts per persona per ICP type
```

No database. No auth middleware. No environment complexity beyond `ANTHROPIC_API_KEY`.

### The pipeline — 5 sequential prompts

Each prompt is a separate Anthropic API call in sequence. The output of each feeds into the context of the next (running debate). Stream each response to the frontend as it completes.

**System prompt (sets context for all calls)**:
```
You are participating in a structured evaluation panel. Your role is [PERSONA].
The submission being evaluated is: "[USER INPUT]"
Context: This is [a product idea being evaluated for potential development /
an investment opportunity being evaluated for potential funding].
Be direct, specific, and honest. Do not be encouraging for its own sake.
```

**Prompt 1 — Devil's Advocate** (goes first, always):
```
As Devil's Advocate, your job is to find the problems before the team commits.
Surface the 3 most serious risks, blockers, or blind spots in this submission.
For each: state the risk clearly, explain why it matters, and ask the specific
question the team must answer before proceeding.
End with a verdict: No blockers / Conditional (state conditions) / Blocked (state why).
```

**Prompt 2 — CPO / Investor Perspective**:
```
[Enterprise ICP]: As CPO, evaluate this product idea on: strategic fit, market
opportunity, defensibility, and go-to-market viability. What's the strongest case
for building this? What's the biggest commercial risk? Verdict: Support /
Conditional / Oppose.

[VC ICP]: As an experienced investor, evaluate this opportunity on: market size,
team/product fit, competitive positioning, and investment thesis. What's the
strongest case for investing? What would give you pause? Verdict: Interested /
Conditional / Pass.
```

**Prompt 3 — PM / Analyst Perspective**:
```
[Enterprise ICP]: As PM, evaluate whether the user problem is real and specific,
whether the proposed solution addresses it, and what requirements are unclear or
missing. What do we not know yet that we must know before building? Verdict:
Support / Conditional / Oppose.

[VC ICP]: As an investment analyst, evaluate whether the problem this startup
solves is real and significant, whether their solution is differentiated, and
what due diligence questions remain unanswered. Verdict: Support / Conditional /
Oppose.
```

**Prompt 4 — Tech Lead Perspective**:
```
Evaluate the technical feasibility of this submission. Is it buildable? What's
the complexity? What's the biggest technical risk or unknown? What would you
spike before committing? T-shirt size: S / M / L. Feasibility: Yes / Stretch / No.
```

**Prompt 5 — Synthesis**:
```
Based on the panel debate above, produce a synthesis: (1) The 2–3 most important
findings from the debate. (2) A recommendation: proceed / proceed with conditions /
do not proceed. (3) If conditional: the 2–3 specific conditions that must be
resolved first. Be concise. The panel has spoken — your job is to resolve tensions
and give a clear direction.
```

### ICP prompt differences

The only difference between enterprise and VC variants is in Prompts 2 and 3 (see above). Prompts 1, 4, and 5 are ICP-agnostic — the Devil's Advocate and Tech Lead ask the same questions regardless. This keeps the codebase simple: one `icpType` flag that switches the system prompt additions for prompts 2 and 3.

### Handling latency

Five sequential API calls will take 90–180 seconds total. This is acceptable for a prototype if:
1. The UI shows something is happening immediately
2. Output streams section-by-section (user reads while later sections generate)
3. The wait is framed as "the panel is deliberating" — not a loading spinner

Stream each section as it arrives. Do not buffer the full response. The live streaming IS the experience.

### Environment

```bash
ANTHROPIC_API_KEY=sk-ant-...
# That's it. No other env vars needed for the prototype.
```

---

## Step 8 (Prototype): 5-Day Build Plan

### Day 1 — Scaffold + Deploy

- [ ] `npx create-next-app prototype --typescript --tailwind --app`
- [ ] Add `@anthropic-ai/sdk` and Vercel AI SDK
- [ ] Deploy empty app to Vercel (confirm deploy pipeline works before writing pipeline code)
- [ ] Build input form: text area + ICP radio + submit button
- [ ] No styling beyond "it works and is readable"

**Done when**: Empty form deploys to Vercel URL without errors.

### Day 2 — Pipeline Core

- [ ] Create `lib/prompts.ts` — write all 5 persona prompts for both ICP variants
- [ ] Create `app/evaluate/route.ts` — API route that runs the 5 sequential Anthropic calls
- [ ] Test prompts directly in Anthropic console first — iterate until output quality is right before wiring to UI
- [ ] Wire form submission to API route; log raw output to console

**Done when**: Submitting the form logs a complete 5-section evaluation to the console.

**Prompt quality bar**: Before Day 3, each persona section must be:
- Specific to the input (not generic boilerplate)
- Written in the persona's voice (DA is blunt; CPO is commercial; PM is precise)
- Different enough from Claude.ai's default output that a user notices

If the output reads like a generic AI response, fix the prompts before building the UI.

### Day 3 — Streaming Output

- [ ] Wire API route to stream responses using Vercel AI SDK `streamText` (or raw SSE if simpler)
- [ ] Render output sections on the page as they arrive
- [ ] Format output: clear persona headers (`## Devil's Advocate`, etc.), readable typography, no raw markdown
- [ ] Add loading state: "Your evaluation is running. 5 experts are reviewing..."

**Done when**: Submit form → watch sections stream in one by one → readable formatted output.

### Day 4 — ICP Variants + Feedback Prompt

- [ ] Confirm ICP selector switches prompts 2 and 3 correctly
- [ ] Test both variants with the same input — output should be noticeably different in framing
- [ ] Add feedback prompt at end of output: "Was this useful? Would you use this again?" + link (Tally form or email)
- [ ] Create Tally/Typeform with 3 questions: (1) Was this useful (1–5), (2) Would you use this again? (yes/no/maybe), (3) What would you change?

**Done when**: Both ICP variants work; feedback prompt visible; form captures responses.

### Day 5 — Internal Testing + Deploy to Secret URL

- [ ] Run 3 evaluations yourself — different ideas, both ICP types
- [ ] Give the URL to 3 people who haven't used prod-man-bot before (no explanation, just the URL)
- [ ] Observe: do they complete? do they re-read? do they say "interesting"?
- [ ] Fix anything that causes confusion before external exposure
- [ ] Confirm the URL is not indexed (no robots.txt allow, no public link from any indexed page)

**Done when**: 3 internal users complete an evaluation without needing explanation. Prototype is deployed and ready for design partner demos.

---

## What "Good Enough" Looks Like

The prototype does NOT need to be:
- Fast (3 minutes is acceptable)
- Polished (basic Tailwind styling is fine)
- Error-proof (a "try again" message is sufficient)
- Mobile-friendly
- Branded

The prototype DOES need to:
- Produce output that's clearly different from "I asked Claude.ai the same thing"
- Make the multi-persona debate visible and readable
- Give users something worth sharing with a colleague
- Work reliably enough to demo to 10–15 design partners

If you're unsure whether something is worth building for the prototype, ask: "Does this help the user experience the debate mechanic?" If no, skip it.

---

## Handoff to Demand Validation

Once deployed:
1. Share the URL in demand-validation.md Task 1 results field
2. Record the 3 internal test reactions
3. Use the URL in all Task 3 (enterprise) and Task 4 (VC) outreach
4. Collect Tally/Typeform responses and paste into Task 1 results at mid-point check-in

---

_Part of `actions/demand-validation.md` — prototype spec only. Not a main product artifact._\
_Generated: 2026-03-16_
