---
title: Product Principles
---

# Product Principles

These are the standing rules that govern product decisions across all incubated products. When personas debate, these break ties and filter options. They are not aspirational — they are constraints.

---

## Core Principles

### 1. Revenue is the measure of success
Every product must generate revenue from the day it launches. PMF is not measured by users, downloads, or "traction" — it's measured by whether people pay, and whether they come back. If a product can't charge at MVP, the problem or the solution isn't clear enough yet.

**In practice this means**: A revenue model is defined and active before a single line of product code is written. If pricing is TBD, the scope is incomplete. The CPO will not approve a PRD without a monetisation section.

---

### 2. Validate demand before starting the build clock
Pre-MVP demand validation (waitlists, social teasers, design partner conversations, pre-sales) is not the same as revenue — but it is how you confirm revenue is possible before investing 3 months building something nobody wants. These are **sequential**, not competing: validate → build → charge.

**In practice this means**: Before user stories are written and the build clock starts, the team must produce at least one real-world demand signal — signups, design partner conversations with explicit interest, or a pre-sale commitment. This is Step 2.5 in the pipeline. If you can't generate interest at zero cost, that's a signal the problem or the framing is wrong — fix it before building.

**This does NOT contradict revenue-at-MVP**: Demand signals (signups, LOIs) gathered before build are the pipeline that converts to paying customers on launch day. Pre-sales collected in Step 2.5 become Day 1 revenue. Building the waitlist *is* part of the work.

---

### 3. 3 months from greenlit idea to a paying user
The 3-month clock starts when demand is validated and the project is greenlit to build — not from first idea. This is intentional: demand validation happens before the clock starts. Once the clock is running, scope is cut to fit the timeline, not the other way around.

**In practice this means**: The POC scope (Step 8) is the forcing function. If it can't be shipped in 3 months by a lean team using in-house expertise, it gets cut. "But it's a dependency for the real feature" is a scope problem, not an exception.

---

### 4. 100%+ gross margin is a product design constraint, not a finance metric
Software scales. Services don't. Every product decision that introduces a human-in-the-loop, a managed operation, or a high-touch support requirement is a product design failure if it's on the critical path to delivering value. Margin is designed in, not optimised later.

**In practice this means**: If supporting 10x users requires 10x headcount, the product is broken. Automation, self-serve, and clear UX aren't nice-to-haves — they're margin protection. The Tech Lead and PM will flag any architecture or workflow that scales linearly with users as a risk.

---

### 5. Compliance is a design input, not a legal review
In our markets — DeFi, financial instruments, tokenised assets, cross-border payments — the regulatory environment shapes what can be built and how. Engaging compliance after the PRD is written is expensive. Engaging it after the product ships is catastrophic.

**In practice this means**: The Devil's Advocate surfaces regulatory and compliance concerns at Step 2. The compliance resource is consulted before the technical architecture is finalised. Any product touching user funds, financial instruments, or regulated geographies has compliance requirements as first-class items in the PRD.

---

### 6. Ship to learn, not to impress
A working product in front of 5 real users beats a polished demo seen by no one. The POC's job is to answer one question: does this hypothesis hold? Everything else is waste until that question is answered.

**In practice this means**: POCs are explicitly allowed to be rough. No CI/CD, hardcoded data, secret URLs instead of auth — these are fine. The only quality bar that matters is: "Can a real user test the core value proposition?" If yes, ship it.

---

### 7. Build above the line.

The line is: what can AI trivially replicate today? And it's rising fast. A product below the line is not a product — it's a services business with a UI, and it has no pricing power once a customer realises they could commission the same thing from a dev agency in weeks.

Evaluate ideas on **embedded knowledge**, not feature complexity. What keeps a product above the line isn't how many features it has — it's whether the value lives in something that can't be easily replicated: proprietary data, domain expertise encoded in the system, novel algorithms, or network effects that take years to build.

Apply the **18-month test** at every ideation gate: will this still be above the line when model capabilities advance further? If probably not, the product has a known expiry date — that might still be worth building, but it must be priced and resourced accordingly.

Apply the **weekend project test**: if a competent developer with agentic tooling could demo a credible version on a Sunday and post it to Twitter, it's not a product idea — treat that as a disqualifying signal at the ideation stage.

Track AI capability announcements as **competitive intelligence**. A model release that wipes billions off a sector's market cap is not noise — it's the line moving. Build a habit of treating frontier model releases as portfolio review triggers.

**In practice this means**: The Quick Business Case (Step 2.3) includes an explicit AI displacement risk section. The Devil's Advocate runs this check at Step 2. Any product where the defensibility argument relies on features alone — rather than embedded knowledge — does not clear the gate.

---

### 8. Build the differentiator. Integrate everything else.
We have deep in-house expertise in EVM/Solidity, full-stack web, and DeFi mechanics. That expertise should be spent on what makes the product unique. Rebuilding auth, payments, analytics, or infrastructure from scratch wastes that advantage.

**In practice this means**: The Tech Lead's default answer to commodity capabilities is "integrate it." The build/buy/partner section of the tech spec must justify every custom build. Existing Web3 primitives (oracles, bridges, existing wallet SDKs) are preferred over reinventing.

---

### 9. One product, one monetisation model (at MVP)
Don't mix revenue models within a single POC. Don't charge a subscription AND take transaction fees AND sell data all at once. Prove one works first. Multiple revenue streams are a scaling problem, not a launch strategy.

**In practice this means**: The PRD includes exactly one monetisation model, clearly defined, with pricing and unit economics sketched. If a second model is compelling, it goes in the "v2 considerations" section, not scope.

---

## Anti-Patterns We Avoid

1. **"We'll monetise later"** — revenue at MVP is non-negotiable. Pre-MVP demand validation (signups, teasers, pre-sales) is fine and encouraged — but when the product ships, it charges. These are not the same thing.
2. **Scope creep through "just one more feature"** — every addition costs 3-month timeline. There is no free scope.
3. **"We'll deal with regulation later"** — you won't, and it'll cost 10x more when you're forced to.
4. **Building for the loudest voice** — enterprise customer, loudest investor, or most vocal early user shapes scope if you let it. The hypothesis and the ICP define scope.
5. **Technically impressive, commercially irrelevant** — the team can build extraordinary things. That doesn't mean they should. "We could build this" is never a reason.
6. **Service businesses disguised as products** — if delivering value requires hiring people as it scales, revisit the model before building.
7. **Confusing a large market with a winnable one** — addressable market is meaningless without a clear entry wedge and a reason we can win.
8. **Building below the line** — features are not a moat. If the product's value lives in features rather than embedded knowledge, and a dev agency with agentic tooling could replicate it in weeks, the product will have no pricing power. "We could build this" is not a reason. "We have embedded this" might be.

---

## Build vs Buy vs Partner

| Approach | When to use |
|---|---|
| **Build** | Core differentiating logic only — smart contracts with unique mechanics, novel protocol integrations, the specific thing that makes the product defensible |
| **Buy / integrate** | Everything commodity — auth (use Clerk/Auth.js), payments (use Stripe/crypto rails), analytics, infrastructure, monitoring, email. Also: existing Web3 primitives (oracles, bridges, existing wallet SDKs) |
| **Partner** | Distribution — new chain partnerships for launch timing, exchange listings for liquidity, community partnerships for user acquisition. Don't build distribution from scratch when ecosystem relationships shortcut it. |

**Default stance**: If it's not the core value proposition, integrate it. The 3-month constraint makes this mandatory, not just preferred.
