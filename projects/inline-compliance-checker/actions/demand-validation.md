---
title: "Action Pack: Demand Validation"
---

# Action Pack: Demand Validation

> **Project**: inline-compliance-checker\
> **Pipeline step**: Step 2.5 — Demand Validation\
> **Generated**: 2026-02-18\
> **Deadline**: 2026-03-04\
> **Time-box**: 2 weeks — if the team can't generate signal in this window, that's a data point, not a reason to extend. Every week in validation is a week off the build clock if the project gets greenlit.\
> **Mid-point check-in**: 2026-02-25\
> **Status**: In progress — awaiting team execution

---

## Objective

Validate that compliance heads at crypto/blockchain companies (a) recognise the compliance review bottleneck as a real, painful problem, (b) would use an AI-powered inline compliance checker, and (c) would pay $20–40/user/month for it. This unblocks the Step 2.5 gate and provides evidence for the Shark Tank memo (Step 2.7).

---

## Context for the Team

We're building a productised version of Quimby — a browser extension that checks written content against compliance rules inline (in Gmail, Outlook, etc.) and gives writers instant feedback with an audit trail for the compliance team. The beachhead is crypto/blockchain companies in our network. The Step 2 debate confirmed the problem is real based on internal experience, but willingness to pay is assumed, not validated. This action pack tests that assumption with real conversations and lightweight outreach.

---

## Tasks

> Tasks are listed in priority order — **start with Task 1**. Direct conversations give better signal faster than landing pages or content.

### Task 1: Design Partner Conversations (Compliance Heads)

| | |
|---|---|
| **Priority** | 1 — highest |
| **Owner** | |
| **Deadline** | 2026-02-28 |
| **Purpose** | Validate problem severity and willingness to pay with named individuals at target companies |
| **Definition of done** | 5+ conversations completed with compliance/legal leads at crypto companies, each with structured notes |

**Instructions**:

1. Identify 8–10 compliance or legal leads at crypto/blockchain companies in our network (Tezos ecosystem, DEX partners, wallet partners, other portfolio companies). Prioritise companies with 50–500 employees and active marketing/comms teams.
2. Reach out via warm intro or direct message. Use the outreach script below.
3. Conduct 20–30 minute conversations. Use the discussion guide below.
4. After each conversation, record results in the template below.
5. Target: complete at least 5 conversations by deadline.

**Draft material**:

> **Outreach message** (adapt to relationship):
>
> Hi [Name],
>
> We're exploring a product idea and your perspective would be incredibly valuable. We've built an internal tool that uses AI to check written content against compliance rules — think Grammarly but for regulatory compliance. We're considering productising it as a browser extension that checks text inline (in Gmail, docs, etc.) and gives writers instant feedback.
>
> Would you have 20 minutes this week or next to share how your team currently handles compliance review of outbound communications? Not a sales pitch — genuinely looking for input on whether this is a problem worth solving as a product.
>
> [Your name]

> **Discussion guide** (do NOT read these as a script — use as conversation prompts):
>
> 1. **Current workflow**: "Walk me through what happens when someone on your team writes a blog post / press release / investor email that needs compliance review. Who's involved? How long does it take?"\
> 2. **Pain severity**: "How many pieces of content go through compliance review per week? What's the average turnaround time? Has it ever caused a missed deadline or publication delay?"\
> 3. **Consistency**: "Do different reviewers flag different things? Is there a single source of truth for your compliance rules?"\
> 4. **Bypass behaviour**: "Does content ever go out without compliance review? What happens when it does?"\
> 5. **Current tools**: "What tools does your compliance team use today? Any automated checking, or is it all manual?"\
> 6. **Reaction to concept**: "Imagine a browser extension that checks text as you write — in Gmail, Google Docs, wherever — against your compliance rules. It highlights issues, explains why, and suggests fixes. The compliance team gets an audit trail of every check. What's your reaction?"\
> 7. **Team size**: "How many people on your team write content that goes through compliance review? Just marketing, or also IR, BD, legal, executives?" _(Critical — validates seat count assumption. Record the exact number and roles.)_\
> 8. **Willingness to pay (open)**: "If this existed and worked well, what would it be worth to your team? What would you expect to pay for something like this?" _(Let them anchor first — don't lead with a number.)_\
> 9. **Willingness to pay (test models)**: "We're considering two pricing approaches. Which feels right for your team? (a) Per user — $25/month per person who uses the extension, or (b) Per organisation — $199/month flat for up to 10 users, $399/month for up to 25." _(Record which model they prefer and why. If they counter with a different number, record that.)_\
> 10. **Objections**: "What would stop you from adopting something like this? What would need to be true for you to trust it?"\
> 11. **Jurisdiction pressure**: "Which jurisdictions' regulations affect your communications the most — EU/MiCA, UK/FCA, US/SEC, Dubai/VARA, or something else?"\
> 12. **Compliance trend**: "Has your compliance burden on marketing and comms increased or decreased over the past year? What's driving that?"\
> 13. **Multi-jurisdiction**: "Do you have separate review processes for content targeting different jurisdictions, or is it one process for everything?"\
> 14. **Data sensitivity**: "If a tool like this processed your text through a cloud API, what would your requirements be around data residency and retention? Would EU-hosted processing be a requirement for you?"

**Results** (filled in by team):

- Status: [ ] Done
- Conversations completed: **_ / 5**
- **Team sizes reported**:
  - Org A:
  - Org B:
  - Org C:
  - Org D:
  - Org E:
- **Pricing model preference**:
- Key quotes / evidence:
- Willingness to pay signal:
- Objections raised:
- Surprises:

---

### Task 2: Quimby Accuracy Baseline (Parallel Spike)

| | |
|---|---|
| **Priority** | 2 |
| **Owner** | |
| **Deadline** | 2026-02-28 |
| **Purpose** | Measure Quimby's current accuracy to have real numbers for customer conversations and to assess core product risk |
| **Definition of done** | Precision and recall measured against a test set of 50+ text samples with known compliance violations |

**Instructions**:

1. Assemble a test set of 50+ text samples related to Tezos compliance rules. Include:
   - 25+ samples with known violations (label which rule each violates)
   - 25+ clean samples that should pass
2. Run each sample through Quimby's `/api/check` endpoint with the current Tezos rule set.
3. For each sample, record: (a) violations flagged by Quimby, (b) whether each flag was correct (true positive) or incorrect (false positive), (c) whether any known violations were missed (false negatives).
4. Calculate:
   - **Precision**: true positives / (true positives + false positives) — "when it flags something, how often is it right?"
   - **Recall**: true positives / (true positives + false negatives) — "of all real violations, how many does it catch?"
5. Document results and any patterns (e.g. "misses subtle implied-guarantee claims but catches explicit ones").

**Results** (filled in by team):

- Status: [ ] Done
- Test set size:
- Precision:
- Recall:
- Patterns / notes:

---

### Task 3: Competitive Landscape Scan

| | |
|---|---|
| **Priority** | 3 |
| **Owner** | |
| **Deadline** | 2026-02-25 |
| **Purpose** | Understand what tools compliance teams at crypto companies currently use, and whether any direct competitor is doing inline AI compliance checking |
| **Definition of done** | A list of 5–10 relevant competitors/alternatives with pricing, positioning, and key differentiators noted |

**Instructions**:

1. Search for tools in these categories:
   - AI-powered compliance text checking (direct competitors)
   - Communication compliance / surveillance (Smarsh, Global Relay, Proofpoint)
   - AI writing assistants with compliance features (Grammarly Business, Writer.com)
   - RegTech content compliance (any vertical-specific tools for crypto/financial services)
2. For each tool found, note: name, pricing, target market, key features, whether it offers inline/real-time checking, and how it handles rule customisation.
3. Ask in design partner conversations (Task 1): "What tools does your compliance team use today?"
4. Summarise: Is anyone doing exactly what we propose? What's the closest competitor, and what's our differentiation?

**Results**: See `competitive-intel/` folder — competitive scan completed by PM Bot (2026-02-18), enriched with startup research (2026-03-18). Full analysis in `competitive-intel/competitors-report.md`.

---

### Task 4: Community Signal (Lightweight)

| | |
|---|---|
| **Priority** | 4 — only if bandwidth allows |
| **Owner** | |
| **Deadline** | 2026-03-04 |
| **Purpose** | Test whether the compliance review bottleneck resonates with a broader audience of compliance professionals in crypto |
| **Definition of done** | 1 post in a relevant community with engagement metrics recorded |

**Instructions**:

1. Identify 1–2 relevant communities where crypto compliance professionals participate (e.g. compliance-focused Telegram groups, LinkedIn compliance communities, r/cryptocurrency compliance threads, GRC-focused Slack groups).
2. Post a discussion prompt (not a product pitch). Use the draft below.
3. Record engagement: replies, upvotes, DMs, and any notable quotes.

**Draft material**:

> **Community post** (adapt to platform norms):
>
> Curious how other crypto/blockchain teams handle compliance review of outbound communications. Our team produces 20+ pieces of content per week (blog posts, investor updates, social media, press releases) and every piece goes through compliance review before publishing.
>
> The process is: write → send to compliance → wait 1-2 days → get feedback → revise → resubmit. It works, but it's slow and doesn't scale.
>
> Has anyone found tools or processes that speed this up without compromising compliance quality? Especially interested in whether anyone's using AI-powered checking.

**Results** (filled in by team):

- Status: [ ] Done
- Platform(s) posted to:
- Engagement:
- Notable quotes:

---

## Conditions Tracker

Outstanding conditions from previous pipeline gates that this action pack should help resolve.

| # | Condition | Source | Owner | Status | Resolution |
|---|---|---|---|---|---|
| 1 | Validate willingness to pay at $20–40/user/month | Step 2 gate (CPO) | Team | **Pending** | To be resolved via Task 1 design partner conversations |
| 2 | Accuracy baseline evaluation | Step 2 gate (PM) | Team | **Pending** | To be resolved via Task 2 accuracy spike |
| 3 | Competitive landscape understanding | Step 1 open questions | PM Bot | **Resolved** | See `competitive-intel/` folder — full analysis complete including Red Oak, Warrant, Theta Lake, VT Writer, Red Marker, Harvey/Legora, Sedric |
| 4 | Platform dependency fallback (directional answer) | Step 2 gate (DA) | Team | **Pending** | To be informed by Task 1 conversations — ask about IT whitelisting and extension policy |
| 5 | Data residency position (US-only or EU-capable at launch?) | Step 2 gate (DA) | PM Bot | **Resolved** | EU-capable at launch is a requirement, not optional. Beachhead weighted toward EU/UK-regulated entities; MiCA data residency obligations make US-only hosting a non-starter. Updated in problem statement. Architecture must support EU deployment from day one. |
| 6 | Liability disclaimer — draft and legal review | Step 2 gate (DA) | Team | **Pending** | Draft required — confirm position with retained legal counsel before design partner trials |
| 7 | AI provider ToS confirmation for compliance use case | Step 2 gate (DA) | Team | **Pending** | Review OpenAI and Anthropic ToS for compliance-use-case compatibility; confirm zero-retention architecture is permissible under enterprise terms |

> Note: Conditions 4–7 are DA constraints that don't need to be fully resolved in this action pack, but any signal gathered during conversations (e.g. "our legal team would need to see a DPA before trialling") should be logged.

---

## Gate Criteria

This action pack is complete when **all** of the following are true:

- [ ] 3+ design partner conversations with explicit strong interest
- [ ] 1+ verbal commitment to pay
- [ ] Accuracy baseline measured
- [ ] Competitive landscape documented — **complete** (see `competitive-intel/`)
- [ ] All tasks have results recorded
- [ ] All conditions resolved or escalated

**If gate criteria are not met**: Do not force it. Record what you found and escalate to the bot — weak signal is itself a signal and should be discussed before proceeding.

---

## Mid-Point Check-in

At **2026-02-25**, check in with the bot — even if tasks are incomplete. Report:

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
