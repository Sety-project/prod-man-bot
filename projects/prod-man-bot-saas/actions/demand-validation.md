---
title: "Action Pack: Demand Validation — Prod-Man-Bot SaaS"
---

# Action Pack: Demand Validation — Prod-Man-Bot SaaS

> **Project**: prod-man-bot-saas\
> **Pipeline step**: Step 2.5 — Demand Validation\
> **Generated**: 2026-03-16\
> **Deadline**: 2026-03-30 (2 weeks)\
> **Time-box**: 2 weeks — Week 1: build prototype + draft ToS. Week 2: run outreach and testing. If the team can't generate signal in this window, that's a data point, not a reason to extend. Every week here is a week off the 3-month build clock.\
> **Mid-point check-in**: 2026-03-23 (after prototype is built — before outreach begins)\
> **Status**: Not started

---

## Objective

Determine whether real buyers — VP Products at scale-ups and investment analysts at VC firms — will pay for structured AI-powered evaluation workflows at the target price (≥£1,500/month enterprise, ≥£3,000/month VC). Three specific questions must be answered:

1. **Willingness to pay**: Do target buyers rate the value at the price point, or do they default to "I'd just use Claude.ai"?
2. **VC channel access**: Can the team reach VC investment analysts through existing or warm-intro relationships, or is that ICP inaccessible without a sales hire?
3. **Prototype converts**: Does experiencing one evaluation run through the pipeline generate "I want to keep using this" — the behavioural signal that validates the experience-dependent value hypothesis?

This action pack unblocks the Step 2.7 Shark Tank Gate. Without demand signal from real buyers, the panel cannot make a go/no-go decision.

---

## Context for the Team

We are validating whether to build a productised version of the internal prod-man-bot system — the AI orchestration tool the company already uses for its own incubation programme. The product is a multi-tenant SaaS that runs structured product and investment evaluations through a 9-step pipeline, with AI "personas" (CPO, PM, Devil's Advocate, etc.) debating each step. Target buyers: VP Products at tech scale-ups (100–1,000 employees) who currently rely on consultancy engagements, and VC investment analysts who are currently building bespoke evaluation workflows themselves using tools like Relevance AI and CrewAI.

The competitive research shows the product fills a real gap — no existing tool does structured adversarial evaluation. The unknown is whether buyers experience enough pain to pay for a productised version rather than using Claude.ai with a prompt, or building it themselves.

**Critical rule**: A throwaway prototype will be built in Week 1. **This prototype code does not carry forward to the actual product build** — it is a validation tool only. No auth, no billing, no production standards. Its only job is to let real users experience one complete evaluation and tell us whether they want more.

---

## Tasks

> Start with Task 1. If only bandwidth for one task: do Task 1 (prototype) and Task 3 (enterprise outreach) in parallel — they are the highest signal-per-hour activities.

---

### Task 1: Build and Deploy the Throwaway Prototype

| | |
|---|---|
| **Priority** | 1 |
| **Owner** | Engineering lead |
| **Deadline** | 2026-03-23 (end of Week 1) |
| **Purpose** | Validate that the pipeline experience creates "I want to keep using this" — the behavioural signal that confirms the value hypothesis. The prototype is the demo vehicle for all outreach tasks. |
| **Definition of done** | A working web URL (secret, no auth) that takes a product idea or investment thesis as text input, runs it through the full prod-man-bot pipeline, and returns a formatted evaluation document. At least 3 people from outside the immediate team have run an evaluation through it. |

**Full prototype spec** (architecture, prompts, day-by-day build plan): see [`actions/prototype-spec.md`](prototype-spec.md)

**Instructions**:

1. Wrap the existing prod-man-bot pipeline in a minimal web form:
   - Input: text area ("Describe your product idea or investment thesis in 1–3 sentences")
   - ICP selector: "I'm evaluating a product idea" / "I'm evaluating an investment opportunity"
   - Submit → pipeline runs → formatted output page (debate log + recommendation)
2. Deploy to a secret URL (no public index, no auth). Use Railway, Vercel, or equivalent — fastest deploy path, not the right path.
3. Do NOT add: authentication, user accounts, billing, persistent storage, email capture, or any production-quality feature. Hardcode what you can. Fake what you must.
4. Add a single feedback prompt at the end of the output page: *"Was this useful? Would you use this again? Reply to this form or email [contact]."* — collect responses manually.
5. Test with 3 internal users (people who haven't used prod-man-bot before) and note their unguided reaction to the output. Look for: unprompted "this is interesting," re-reading the output, asking "can we run another one?"

**Draft prototype spec** (minimal):

```
Page 1: Input form
- Headline: "Run a structured evaluation. Free."
- Sub: "Describe a product idea or investment opportunity below. Our AI panel debates it and returns a structured assessment."
- Text area: "What are you evaluating?" (3–5 sentence prompt guidance)
- Radio: "This is [ ] a product idea  [ ] an investment opportunity"
- Button: "Run evaluation"

Page 2: Processing (loading state — 60–120 seconds)
- "Your evaluation is running. [Name] personas are reviewing your idea."
- Progress indicator (fake is fine)

Page 3: Output
- Evaluation title, date
- Debate log (formatted — each persona's verdict)
- Synthesis and recommendation
- Feedback prompt: "Was this useful? Would you use this again? [Short form / email link]"
```

**What to measure**:
- Did they complete the evaluation (task completion)?
- Did they read the full output or skim and close?
- Did they say "can we run another one?" (repeat intent)
- Did they share it with a colleague unprompted?
- Did they say "this is what I was trying to build with [other tool]"?

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Internal test reactions (3 people): ___
- "Can I keep using this?" count: ___
- Surprises: ___

---

### Task 2: Draft Terms of Service (Prerequisite for Outreach)

| | |
|---|---|
| **Priority** | 2 (must complete before Tasks 3 and 4 begin) |
| **Owner** | Founder / legal resource |
| **Deadline** | 2026-03-23 (end of Week 1) |
| **Purpose** | Enterprise and VC buyers will ask "who owns the outputs?" before sharing commercially sensitive strategy or deal information. Without a clear answer, design partner conversations stall at the data handling question. |
| **Definition of done** | A 1-page terms summary (not full legal ToS — just the critical points) that can be shared with design partners before they use the prototype. |

**Instructions**:

Draft a brief data handling statement covering:

1. **Data ownership**: All inputs, analysis outputs, and evaluation documents are owned by the user/organisation. We claim no rights to output content.
2. **LLM data handling**: Inputs are processed by Anthropic's API. Under Anthropic's commercial API terms, data is not used for model training. Default retention: 30 days, then deleted. [Source confirmed — Anthropic commercial terms].
3. **No sharing**: Tenant data is not shared with other tenants or third parties.
4. **Advisory only**: Outputs are AI-generated analysis for informational purposes. Not professional advice. No warranty on accuracy.
5. **Confidentiality**: We treat all inputs as confidential business information.

**Draft language** (adapt as needed):

> *"Everything you input and all outputs generated belong to you. We don't use your data to train AI models, and we don't share it with other users or third parties. Outputs are AI-generated analysis to support your decision-making — not professional advice. We treat your inputs as confidential."*

Share this as a plain-English paragraph (not a legal document) with design partners before they run their first evaluation.

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Draft reviewed by: ___
- Any legal blockers identified: ___

---

### Task 3: Enterprise Design Partner Outreach

| | |
|---|---|
| **Priority** | 3 |
| **Owner** | Founder / BD lead |
| **Deadline** | 2026-03-30 (end of Week 2) |
| **Purpose** | Validate WTP from enterprise ICP (VP Product / Head of Product at scale-ups). Target: 5+ conversations, 3+ strong interest signals, 1+ "I would pay for this at £[price]." |
| **Definition of done** | 5+ conversations completed with documented outcomes. At least one explicit WTP signal at ≥£1,500/month. Objection patterns recorded. |

**Instructions**:

1. Identify 15–20 target contacts: VP Product / Head of Product at tech scale-ups (100–1,000 employees). Sources:
   - Direct network: founders/PMs the team knows personally
   - LinkedIn: search "VP Product" / "Head of Product" filtered to tech companies, 100–1,000 employees
   - Portfolio companies of any investor relationships
   - PM community: ProductTank attendees, Lenny's Newsletter community members

2. Send outreach message (see draft below). Keep it short — lead with the prototype URL, not a pitch.

3. In the conversation, follow this script:
   - **Open** (2 min): "I want to show you something we've built. Can you run a real product evaluation through it — something you're actually working on — and tell me what you think?"
   - **Observe** (10–15 min): Watch them use the prototype. Don't explain it. Note: Do they finish? Do they re-read? Do they ask questions about the output? Do they say "this is interesting"?
   - **Probe** (10 min):
     - "What was your reaction to the Devil's Advocate section? Was that useful or annoying?"
     - "How does this compare to what you'd get from Claude.ai or a consultant?"
     - "If this were a product you could use any time, what would you pay for it?"
     - "Who else on your team would use this?"
   - **Close**: "We're deciding whether to build this properly. Would you be a design partner — early access in exchange for feedback sessions?"

4. Record verbatim quotes, especially:
   - "This is what I was trying to do with..."
   - "I'd pay £X for this"
   - "I would/wouldn't use this because..."
   - "The [specific feature] is the part that's interesting"

**Draft outreach message** (LinkedIn DM or email):

> **Subject**: Quick question about product decisions at [Company]
>
> Hi [Name],
>
> I know you're heads-down at [Company]. Quick question: how do you currently evaluate new product initiatives before committing to build them? Formal process, gut feel, consultancy, something else?
>
> Reason I ask — we've built something I'd love your reaction to. It's a structured AI evaluation tool that runs your product ideas through a debate between CPO/PM/tech/devil's advocate perspectives and returns a board-ready assessment. 5 minutes to try, no signup.
>
> [prototype URL]
>
> If you have 20 minutes to try it on a real idea and tell me what you think, I'd be grateful. Happy to return the favour.
>
> [Name]

**Positioning variants to test** (alternate between contacts, note which resonates):
- Version A: "Replace your next consultancy engagement"
- Version B: "Structure your product decisions the way experienced CPOs do"
- Version C: "The AI panel that challenges your ideas before your team does"

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Outreach sent: ___ contacts
- Conversations completed: ___
- Strong interest (would use / would pay): ___
- WTP signals (note price mentioned): ___
- Primary objection pattern: ___
- Best verbatim quote: ___
- Surprises: ___

---

### Task 4: VC Network Assessment + Outreach

| | |
|---|---|
| **Priority** | 4 |
| **Owner** | Founder |
| **Deadline** | 2026-03-23 (assessment by end of Week 1); outreach in Week 2 if viable |
| **Purpose** | Assess whether the VC ICP is reachable through existing relationships. VC buyers have higher ACV (£3K+/month) but the company has no established VC network. If the channel is inaccessible, the VC ICP is deprioritised to v2 for MVP. |
| **Definition of done** | Either: (a) 3+ conversations with VC investment analysts and documented WTP signal, OR (b) honest assessment that VC channel is not accessible without a sales hire and documented decision to deprioritise VC for MVP. Both are valid outcomes. |

**Instructions**:

**Week 1 — Network audit (1 hour)**:

Map the team's connections to VC investment professionals. Specifically:
- Direct contacts: Does anyone on the team personally know an investment analyst or partner at a VC fund?
- Portfolio connections: Are any of the company's existing investors connected to VC funds that could make intros?
- DeFi/blockchain network: Are any DeFi-native investors or crypto VCs in the team's network? (Less ideal ICP fit but accessible)
- LinkedIn second-degree: Check whether LinkedIn connections include investment analysts at VC firms

**If 5+ warm-intro paths exist**: Proceed with VC outreach using script below.

**If fewer than 5 paths**: Flag immediately at mid-point check-in. Do not spend Week 2 on cold VC outreach — the signal/effort ratio is too low. Recommend deprioritising VC ICP for MVP and revisiting after enterprise traction is established.

**Draft VC outreach message** (warm intro only — do not cold-DM):

> Hi [Name],
>
> [Mutual contact] suggested I reach out — hope that's okay.
>
> Quick context: we've built a structured investment evaluation tool that runs a startup opportunity through a multi-perspective AI analysis (product viability, market, technical feasibility, devil's advocate challenge) and returns a consistent investment memo. Built because we needed it ourselves for our own incubation programme.
>
> I know several VC analysts are building something similar themselves using Relevance AI and CrewAI right now. We've productised it. I'd love your reaction — it's 5 minutes to try on a real deal you're looking at: [prototype URL]
>
> If it's useful, I'd love 20 minutes to understand how you currently approach deal evaluation and whether this fills a real gap.
>
> [Name]

**VC conversation script** (same structure as Task 3, adjusted probes):
- "Walk me through how you currently evaluate a new deal. What does that workflow look like?"
- "What parts of the evaluation process are most time-consuming or inconsistent across the team?"
- "What did you make of the devil's advocate section? Is that the kind of challenge you'd want in an investment memo?"
- "You're building something similar yourself with [Relevance AI / CrewAI / etc.] — what made you go the DIY route rather than buying a product?"
- "If this saved your team 4–6 hours per deal evaluation, what would you pay for it per month?"

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Warm-intro paths identified: ___
- Decision: [ ] Proceed with VC outreach / [ ] Deprioritise VC to v2
- Conversations completed: ___
- WTP signals (note price): ___
- Primary objection: ___
- Surprises (especially: are they building this themselves?): ___

---

### Task 5: PM Community Validation Post (Optional — if Tasks 3/4 under-deliver)

| | |
|---|---|
| **Priority** | 5 — run only if design partner outreach (Tasks 3/4) yields fewer than 5 conversations by Day 10 |
| **Owner** | Founder / PM lead |
| **Deadline** | 2026-03-28 |
| **Purpose** | Broad signal from the PM community on problem resonance and willingness to try. Lower quality than design partner conversations but faster and broader. |
| **Definition of done** | Post published in 2+ relevant communities. 20+ meaningful responses (comments, not just upvotes). At least 5 replies that express the problem in their own words. |

**Instructions**:

Post to: Reddit r/ProductManagement, Lenny's Community (if accessible), ProductTank Slack (if accessible), LinkedIn (product leader network).

**Draft post** (adapt tone per community):

> **What do you use when you need to evaluate a new product initiative properly — not just brainstorm?**
>
> I'm talking about the structured "should we actually build this?" question. Problem validation, competitive analysis, technical feasibility, business case. Not roadmap prioritisation — the step *before* the roadmap.
>
> My experience: most teams either (a) hire a consultancy and wait 6 weeks, (b) run an internal workshop that mostly confirms what leadership already wants to do, or (c) just start building and learn later.
>
> We've been experimenting with running these evaluations through an AI-powered structured process — essentially an automated CPO/PM/Devil's Advocate panel that debates the idea before you commit. Happy to share a prototype with anyone interested in trying it on a real idea.
>
> Curious how others handle this. What's your actual process?

**What to look for**:
- Replies that describe the problem in their own words (use this language for positioning)
- "We do X instead" — competitive alternatives you haven't identified
- "This is exactly my problem" — ICP confirmation
- "I'd try that" — demand signal
- Objections and reasons people wouldn't use it

**Results** (filled in by team):

- Status: [ ] Not started / [ ] In progress / [ ] Done
- Communities posted to: ___
- Total responses: ___
- "This is my problem" responses: ___
- Most useful customer language captured: ___
- Surprises: ___

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates:

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 1 | WTP confirmed at target price (≥£1,500/month enterprise, ≥£3,000/month VC) | Step 2.3 gate | | Open | Tasks 3 + 4 |
| 2 | VC ICP GTM channel validated — company has no established VC network | Step 2.3 gate | | Open | Task 4 |
| 3 | Prototype experience resolves "why not just use Claude.ai?" objection | Step 2.3 gate | | Open | Task 1 + Tasks 3/4 |
| 4 | ToS drafted before any design partner conversation | Step 2 gate | | Open | Task 2 |
| 5 | Onboarding UX as explicit first-class PRD scope (note for Step 6) | Step 2 gate | | Carried forward | Log in debate-log when Step 3 begins |
| 6 | LLM-agnostic architecture as design principle (note for Tech Lead at Step 4) | Step 2 gate | | Carried forward | Tech Lead to confirm at Step 4 |

---

## Gate Criteria

This action pack is complete when **at least one** of the following demand signals is met:

- [ ] 20+ genuine signups or prototype completions from target ICP (not internal team)
- [ ] 3+ design partner conversations with explicit strong interest ("I would use this / pay for this")
- [ ] 1+ verbal or written commitment to pay at ≥£1,500/month
- [ ] Prototype generates 3+ "can I keep using this?" responses from non-team users

**AND** all of the following:
- [ ] Task 2 (ToS) complete before any design partner conversation happens
- [ ] Task 4 VC network assessment complete with explicit go/no-go decision documented
- [ ] All task results recorded (even if result is "no signal" — record what happened)
- [ ] Conditions tracker updated with resolution or escalation for each open condition

**If gate criteria are not met by 2026-03-30**: Record results and bring back to the bot. Weak signal — especially "I'd just use Claude.ai" as a consistent objection — is itself a signal that the positioning or the prototype experience needs adjusting before committing to the build clock.

---

## Mid-Point Check-in (2026-03-23)

At the end of Week 1, report:

1. Is the prototype live? (Task 1 done/not done)
2. Is the ToS draft ready? (Task 2 done/not done)
3. VC network audit result — how many warm-intro paths exist? Go/no-go on VC outreach?
4. Any early prototype reactions from internal testing?
5. Any blockers to starting Tasks 3/4 in Week 2?

The bot will confirm whether Week 2 outreach plan is appropriate or whether the prototype needs adjustment before external exposure.

---

## Handback

When complete (or by 2026-03-30), paste task results back to the bot or point to this file. The bot will:

1. Log results in `debate-log.md` under Step 2.5
2. Assess whether gate criteria are met
3. Update Demand Confidence scorecard dimension (currently 3 / Medium)
4. Either advance to Step 2.7 (Shark Tank memo generation) or flag what's missing
5. Generate the Step 2.7 Shark Tank memo if gate passes

---

_Generated by PM Bot from `templates/action-pack.md` — 2026-03-16_
