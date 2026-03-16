---
title: "Pricing Landscape — Prod-Man-Bot SaaS"
project: prod-man-bot-saas
generated: 2026-03-16
knowledge_cutoff: 2025-08
---

# Pricing Landscape — Prod-Man-Bot SaaS

---

## Dominant Value Metric

**Per-seat/user** is dominant across established PM tools (Productboard, Aha!, Notion, Craft.io). [Data — confirmed from public pricing pages as of Aug 2025]

AI-native tools (ChatPRD, Claude.ai) use **usage-based or flat subscription** models, often with a free tier and a modest paid tier. [Data]

**Implication for us**: Per-seat pricing is the market default but is poorly suited to this product. The value is per *project evaluation*, not per user. A flat *per-tenant* subscription (or per-project credits) better maps to the value delivered and avoids the "how do I justify adding a seat?" question for solo VP Product buyers. This is a differentiated pricing model — price anchored to consultancy engagement cost, not per-seat SaaS norms.

---

## Price Range (annual — primary reference point for this market)

| Category | Low end | Mid | High end | Notes |
|---|---|---|---|---|
| Generic AI assistants (Claude Pro, ChatGPT Teams) | $240/yr | $240/yr | $2,400/yr | [Data] |
| AI PM artifact tools (ChatPRD) | $240/yr | $480/yr | ~$1,200/yr | [Estimate] |
| PM platforms (Productboard, Aha!) | $240/seat/yr | $600/seat/yr | $1,200+/seat/yr | [Data — public pricing] |
| Competitive intelligence SaaS (Crayon, Klue) | $15,000/yr | $25,000/yr | $50,000+/yr | [Estimate — pasted research; pricing behind sales wall] |
| VC intelligence platforms (CB Insights) | ~$60,000/yr | ~$60,000/yr | Custom | [Estimate — pasted research; site blocked for verification] |
| VC data platforms (PitchBook) | ~$100,000/yr | ~$100,000/yr | Custom | [Estimate — pasted research] |
| Boutique strategy consultancy | £5k/project | £20k–50k/project | £500k+/engagement | [Estimate] |

**Our implied positioning — revised**:
- **Enterprise ICP**: £15K–36K/year (£1,250–3,000/month). Anchors against Crayon/Klue ($15K–50K/year) and consultancy replacement. Strong ROI story.
- **VC ICP**: £25K–60K/year (£2,100–5,000/month). Anchors against CB Insights ($60K/year) as cheaper, and against DIY workflow builds (engineering time). Strong ROI story.

Both ICPs sit in a credible pricing band relative to their reference competitors. The VC ICP has materially higher ACV ceiling — this is the primary reason to serve both ICPs and not narrow to enterprise only.

---

## Free Tier: Table Stakes?

**Yes — in the AI tool and PM platform segments.** [Data]

All major competitors offer some form of free access:
- Claude.ai: free tier with rate limits
- ChatPRD: free tier (limited generations)
- Productboard: free for small teams
- Aha!: free trial
- Notion: free tier (individual)

**Implication**: A free trial or free-tier is expected by buyers doing self-serve evaluation. Without one, marketing funnel conversion is significantly harder. For PLG acquisition (the recommended channel), a free tier or time-limited trial is essentially mandatory.

**Recommendation for MVP**: Time-limited free trial (14–30 days, one full project evaluation) rather than a permanent free tier. Rationale: the value is experienced through a complete evaluation cycle — a usage-limited free tier (e.g. "3 steps free") fragments the experience and doesn't demonstrate the pipeline value.

---

## Tier Structures

| Tier | Suggested positioning | Price | What's included |
|---|---|---|---|
| **Trial** | Self-serve validation | Free (14–30 days) | 1 full project evaluation |
| **Starter** | Solo VP Product / founder | £500–800/month | 3 active projects, 1 user, standard personas |
| **Team** | Product team (2–5 users) | £1,500–2,500/month | Unlimited projects, 5 users, full persona set, history |
| **Enterprise** | Larger orgs with security requirements | Custom (£3,000+/month) | Dedicated tenancy, ZDR, SSO, custom personas, SLA |

> These are recommendations for Step 2.3/PRD — not confirmed. [Assumption]

---

## Pricing Whitespace

1. **Project-based credit model**: No competitor offers "pay per evaluation" for the structured pipeline use case. Could be a useful entry point for occasional buyers (e.g. a team that only evaluates 2–3 major initiatives per year). [Assumption]

2. **Consultancy-replacement value framing**: No software product explicitly prices against consultancy rates. The absence of this framing is either an opportunity (we own the positioning) or a signal (no one has made it work). [Assumption — to be tested in Step 2.5]

3. **Domain-specific vertical pricing**: A "fintech/regulatory edition" that emphasises the DeFi and compliance personas could command premium pricing (£3,000–5,000/month) from regulated-industry product teams. [Assumption]

---

## Our Implied Positioning

Flat per-tenant subscription, anchored to consultancy value:
- **Value metric**: per-tenant (company), not per-seat — removes friction for small teams and makes the ROI story clean
- **Anchor**: one consultancy engagement = 12 months of subscription
- **Entry tier**: generous free trial to enable PLG discovery
- **Expansion lever**: team seat growth, custom personas, enterprise tenancy

---

## Risks (pricing traps to avoid)

1. **Per-seat trap**: If we copy the per-seat norm, we'll be compared to Productboard and Notion on features, not consultancies on outcomes. We lose that fight.

2. **Too cheap = wrong buyer signal**: Pricing below £500/month signals "another AI tool" rather than "senior advisory function." The buyer must feel they're buying a professional service, not a chatbot.

3. **Annual contract before PLG validation**: Pushing annual contracts before the product proves self-serve value will stall the funnel. Monthly billing at MVP, annual as expansion lever.

4. **LLM cost pass-through risk**: High-usage tenants running many evaluations per month generate meaningful Anthropic API costs. At £1,000/month flat, a tenant running 20+ full evaluations could be margin-negative. Evaluate usage caps or fair-use thresholds at MVP. [Assumption — needs cost modelling at Step 2.3]
