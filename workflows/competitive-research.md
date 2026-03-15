---
title: Competitive Research Protocol
---

# Competitive Research Protocol

This workflow defines the three-wave research process executed by `/startup-competitors`. It is called after project context has been extracted from pipeline artifacts — do not run intake Q&A; all context comes from steps 1 and 2.x.

---

## Before You Start

From the project artifacts, you will have:
- **Seed competitors** (from 02.3 if it exists, or discover in Wave A)
- **Target user profile** (precise — use the affected user from 02-problem-statement, not the broad segment)
- **Problem hypothesis** (exact falsification conditions from 02-problem-statement)
- **Our stated wedge** (the differentiation claim we're entering the market with)

Use these to focus every research query. Generic competitive research is useless — anchor every question to our specific hypothesis and target user.

---

## Research Standards

All claims require a confidence tag:
- **[Data]** — directly sourced from a verifiable publication, pricing page, SEC filing, Crunchbase, etc. Cite the source.
- **[Estimate]** — derived by proxy (e.g. inferred ARR from team size × per-seat estimate). State the proxy method.
- **[Assumption]** — no data found; acknowledged gap. State what would need to be true.

Cross-reference key claims across 2–3 independent sources. When sources diverge, document both figures. Flag any data older than 12 months as potentially outdated.

**Never fabricate.** If 3 query variations yield nothing, declare a data gap and suggest what source type could fill it.

---

## Wave A: Competitor Profiles + Pricing Intelligence

### A1: Competitor Deep-Dives

**If seed competitors exist** (from 02.3): start research from the seeded list. Do not ignore these in favour of cold discovery. Seeds reflect the team's knowledge at Step 2.3 — new entrants, pivots, and acquisitions since then won't be in the seed list.

**Always run cold discovery**, regardless of seed count. The seed list does not substitute discovery — it seeds it. Run the discovery queries below in parallel with deep-diving the seeds. New findings from discovery are additive; omit only if they are clearly out of scope after a brief review.

**If no seeds exist**: run discovery first, then deep-dive the discovered list.

**Discovery queries** (adapt category from project artifacts — run all of these):
- `"[product-category] platform"` — simplest category search; catches new entrants the 02.3 team didn't know
- `"[product-category]"` — bare noun phrase; catches framework publications, research reports, and industry initiatives that don't self-describe as "platforms" or "tools" (e.g. investment firms, standards bodies, TradFi incumbents entering the space)
- `"best [product-category] tools [year]"`
- `"[product-category] software comparison"`
- `"alternatives to [closest analogy from idea-brief]"`
- `"[target user role] tools for [problem keyword]"`
- Product Hunt: `site:producthunt.com [product-category]`

**Known blind spot — result depth**: This bot's search tool returns approximately 10 results per query (page 1 equivalent). Competitors ranked 11+ will not appear even when the underlying search engine would return them. Research publications from investment firms, TradFi institutions, and standards bodies (e.g. Galaxy Research, S&P Global, EEA) tend to rank lower than product landing pages and so are disproportionately affected by this truncation.

For important discovery queries, ask the human team to check page 2 of Bing or DuckDuckGo results for the bare noun phrase query (`"[product-category]"`). Confirmed: Galaxy Research's DeFi risk framework was position 11 on Bing for "defi credit risk ratings" — visible to a human, invisible to this bot.

Aim for **5–8 direct competitors** plus **2–3 adjacent solutions** that compete for budget or attention even if product differs.

**For each competitor, research and document:**
- Website URL, founding year, HQ, team size signal (LinkedIn headcount range)
- Funding stage and total raised [Data from Crunchbase/PitchBook; Estimate if not found]
- Product positioning headline (exact copy from their homepage)
- Target customer (who they say they serve)
- Core features (3–5 most prominently marketed)
- Social proof: G2/Capterra rating and review count; notable customer logos
- Primary strengths (honest assessment)
- Exploitable weaknesses — specifically: does our problem hypothesis identify a gap they don't address?
- Threat level: **High / Medium / Low** with one-sentence rationale

**Market structure summary:**
- Is the market Monopoly / Duopoly / Oligopoly / Fragmented / Emerging?
- Dominant funding pattern (bootstrapped, seed, Series A+, PE-backed)?
- Key positioning themes across the field?
- Does any competitor directly address our wedge? If yes, how?

### A2: Pricing Intelligence

For each competitor (prioritise the top 5 by relevance):

**Research queries:**
- `"[competitor] pricing"` — capture pricing page directly
- `"[competitor] pricing plans review"` — find breakdowns and comparisons
- `"[competitor] enterprise pricing"` — find sales-negotiated rates if available
- `"[competitor] price increase"` — detect historical changes
- Reddit/forums: `"[competitor] pricing is too expensive"` or `"[competitor] cost"` — real user cost discussions

**For each competitor, document:**
- Value metric (per-seat / usage-based / flat / outcome-based / free + marketplace fee)
- Tier structure: tier names, price points, feature limits at each tier
- Free tier: yes/no, limits
- Annual discount % if visible
- Pricing psychology tactics (charm pricing, anchoring, feature gating)
- Switching costs: technical (data export?), contractual (lock-in clauses?), data portability

**Pricing summary:**
- Dominant value metric across market
- Price range (low end to high end, monthly)
- Is free tier table stakes in this market?
- Pricing whitespace: where is there no offering? What price point or tier structure is absent?
- Where do we fit, and is our implied pricing defensible?

---

## Wave B: Customer Sentiment Mining

**Focus all sentiment mining on the problem our hypothesis addresses.** Use the exact problem statement and affected user profile from 02-problem-statement. We are looking for evidence that customers of competitors experience the same pain — or evidence they don't, which challenges our hypothesis.

### B1: Review Mining

**Platforms to check** (not all will have coverage — check and note which do):
- G2, Capterra, TrustRadius, GetApp — formal review sites
- Product Hunt — launch comments and reviews
- App Store / Play Store — if applicable
- YouTube — "review", "tutorial", "[competitor] honest review"

**For each competitor with reviews, extract:**
- Top recurring praise themes (what do customers genuinely love?) — with frequency signal
- Top recurring complaints — specifically flag any that match our hypothesis
- Verbatim quotes that use customer language (not vendor language) — cite source URL
- Feature requests that appear across multiple reviews
- Churn signals: what reasons do customers give for leaving or considering leaving?

**Cross-competitor patterns:**
- Is there a structural complaint that appears across multiple competitors? That's a market gap.
- What do customers call the problem we're solving? Use their language, not ours.
- Does the evidence strengthen or weaken our problem hypothesis?

**Note when review data is scarce** — expand to case studies, blog posts, and industry site write-ups.

### B2: Forum & Community Mining

**Platforms to search:**
- Reddit: subreddits relevant to the target user role and industry
- Hacker News: `site:news.ycombinator.com [competitor or category]`
- Indie Hackers: for bootstrapped/early-stage context
- Quora: `"[competitor] vs"` or `"best tool for [problem]"`
- Discord/Slack communities: check if major competitors run communities; note themes if accessible
- Twitter/X: `"[competitor]" -from:[competitor]` — candid user reactions

**What to look for:**
- Migration stories: why did people switch away? To what? What tipped the decision?
- "What do you use for [problem]?" threads — which solutions get recommended and why?
- Unprompted complaints that match our hypothesis
- Language map: exact phrases users use when describing the problem we're solving

**Cross-reference:** Do forum discussions match review patterns, or contradict them? Contradictions are valuable signals.

---

## Wave C: GTM & Strategic Signals

### C1: Go-to-Market Analysis

For each top-3 competitor by threat level:

**Research queries:**
- `"[competitor] blog"` — assess content strategy (frequency, topics, SEO intent)
- `"[competitor] case study"` — who do they publicly claim as customers? What use cases?
- `"[competitor] partner"` or `"[competitor] integration"` — distribution plays
- Google Ads transparency: check if running paid ads, what keywords
- LinkedIn: company page followers, recent posts, ad library

**Document:**
- Acquisition model: self-serve / sales-assisted / enterprise / community-led / PLG?
- Primary content topics and SEO intent (informational, transactional, comparison)
- Paid advertising presence: yes/no; estimated keywords targeted
- Partnership and integration ecosystem (who do they plug into?)
- Community strategy (own community? Active participation in existing communities?)
- Sales motion signals: do they list pricing publicly or gate behind sales contact?

**Channel opportunity matrix:**
- Which channels are all major competitors using? (saturated — harder to compete)
- Which channels are absent or weak across competitors? (opportunity)
- Which channel best matches our target user's actual behaviour (from problem-statement)?

### C2: Strategic & Growth Signals

**Research queries:**
- Crunchbase/LinkedIn: funding rounds, dates, amounts, investors [Data]
- LinkedIn hiring: filter by company, last 30–90 days. What roles? Engineering vs. Sales vs. Support signals different priorities
- `"[competitor] acqui-hire"` or `"[competitor] acquired"` — M&A activity
- `"[competitor] new feature"` or `"[competitor] launches"` — product direction
- `"[competitor] API"` or `"[competitor] platform"` — moving up-market or toward ecosystem?
- SEO footprint: Ahrefs/Semrush screenshots or estimates (domain rating, organic traffic estimate)

**Document for each major competitor:**
- Funding trajectory (flat / accelerating / decelerating) [Data or Estimate]
- Hiring pattern — what does the team composition signal about strategic bets?
- Product direction: are they moving up-market (enterprise features), down-market (self-serve simplicity), or horizontal (platform/ecosystem)?
- Content gaps: what topics is no competitor addressing that our target user searches for?

**Strategic landscape summary:**
- Which competitors are growing fastest? [Estimate]
- Which appear to be plateauing or contracting?
- Is there a consolidation signal (M&A activity)?
- Where is the market heading in 12–18 months based on hiring and product signals?
- How does this affect our entry timing?

---

## Synthesis

After all three waves are complete, produce four deliverables:

### 1. `competitors-report.md`

```
---
title: "Competitive Intelligence Report — [Project Name]"
project: [slug]
generated: [date]
pipeline_step: "competitive-research"
---

## Market Concentration
[Fragmented / Oligopoly / etc. — 1 paragraph with confidence rating]

## Key Players
[Summary table: competitor | threat level | funding | model | primary weakness]

## Strategic Opportunities
[3–5 specific opportunities identified, each tied to a data point or sentiment gap]

## Risks to Our Hypothesis
[Honest list: findings that challenge our problem statement or wedge claim, with source]

## Wedge Validation
[Does research confirm, partially confirm, or challenge our stated wedge? Be specific.]

## Data Gaps & Limitations
[Named gaps — what we couldn't find and what source type could fill it]
```

### 2. `competitive-matrix.md`

A feature comparison table:

```
| Feature / Capability | [Us] | [Competitor 1] | [Competitor 2] | ... |
|---|---|---|---|---|
| [Feature] | Planned | Yes | No | ... |
```

Below the table:
- **Gaps**: capabilities no competitor offers well (opportunity)
- **Table stakes**: capabilities every competitor offers (must-have, not differentiating)
- **Our differentiation**: where we are distinctly different (test against our wedge claim)

### 3. `pricing-landscape.md`

```
## Dominant Value Metric
## Price Range (monthly)
## Free Tier: Table Stakes?
## Tier Structures [table]
## Pricing Whitespace
## Our Implied Positioning
## Risks (pricing traps to avoid)
```

### 4. Battle Cards — one file per competitor at `battle-cards/[slug].md`

```
---
title: "Battle Card: [Competitor Name]"
---

## Snapshot
- Website:
- Founded:
- Funding:
- Team size: [estimate]
- Pricing:

## What They're Good At (honest)
[2–3 genuine strengths — do not downplay]

## Exploitable Weaknesses
[Specific, sourced — tie to customer complaints where possible]

## Why We Win
[Specific differentiators vs. this competitor — grounded in research, not marketing copy]

## Counter-Arguments
[What they'll say about us — and how to respond]

## Churn Signals
[What makes their customers consider leaving — verbatim language where available]

## Watch Items
[Strategic moves to monitor: product direction, hiring, funding]
```

---

## Pipeline Impact Notes

After saving all deliverables, produce a short **Pipeline Impact** section:

1. **02.3 Quick Business Case updates**: List specific sections in `02.3-quick-business-case.md` where research findings differ from or enrich the existing analysis (competitor entries, MOAT strength ratings, wedge validation, market structure). Flag as recommended updates — do not auto-apply.
2. **02-problem-statement evidence**: Note if Wave B sentiment mining provides evidence that upgrades or downgrades any "Assumed" or "Unknown" entries in the evidence table.
3. **Debate log conditions**: Cross-reference Devil's Advocate conditions from `debate-log.md`. State explicitly if any condition is resolved, worsened, or unchanged by research findings.
4. **Step 2.5 / demand validation**: Flag any insights from competitor customer language that should shape the demand validation messaging or landing page copy.
