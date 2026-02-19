# Scorecard: Portfolio Ranking Methodology

## Why Not a Weighted Average

Weighted scorecards with 10 dimensions and 1–10 scales destroy more prioritisation decisions than they help. The problems:

1. **False precision** — a project scoring 7.2 vs 7.4 is noise, not signal
2. **Weight arguments** — teams argue about whether "strategic fit" should be 15% or 20% instead of arguing about strategy
3. **Average flattening** — a project scoring 2/5/5/2 looks the same as 3/3/4/4 in an average, but they're fundamentally different bets

The goal is a system that surfaces risk and enables stack-ranking, not one that generates a number everyone can argue with.

## Two-Tier System

### Tier 1: Three Binary Filters (Pass/Fail)

These aren't scored — they're gates. Fail any one, the project doesn't get ranked.

| Filter | Question | Source |
|---|---|---|
| **Margin** | Does the revenue model structurally support 100%+ gross margin? | Revenue sketch in Step 2.3 |
| **Buildable** | Can a lean team ship an MVP in 3 months with in-house expertise? | Tech Lead t-shirt size + expertise table |
| **Wedge** | Can we name a specific, defensible reason we win vs. the top 2 competitors? | Competitive landscape in Step 2.3 |

These exist to **kill**, not to rank. They're non-negotiable per `company/vision.md` constraints. No point scoring a project on four dimensions if it fails the margin test.

### Tier 2: Four Strategic Dimensions (Scored 1–5)

1–10 is false precision. Nobody can meaningfully distinguish a 6 from a 7. Use a 5-point scale with named anchors so that scores are consistent across projects and across time.

---

## Dimension 1: Demand Confidence

How much evidence exists that people want this and will pay for it?

| Score | Anchor | Example |
|---|---|---|
| 1 | Pure assumption — no evidence anyone wants this | "We think this would be cool" |
| 2 | Anecdotal — "I've heard people complain about this" | Team member saw a tweet; one person mentioned it |
| 3 | Indirect evidence — forum posts, competitor traction, adjacent market data | Competitor raised funding; Reddit threads about the problem; adjacent product has traction |
| 4 | Direct signal — conversations with target users, waitlist interest | 5+ ICP conversations confirming pain; early waitlist signups |
| 5 | Committed — LOIs, pre-sales, or explicit "I would pay for this" from ICP | Signed LOI; pre-sale revenue; design partner committed |

**Note**: This dimension gets updated after Step 2.5 (demand validation). At Step 2.3 it reflects pre-validation evidence only.

---

## Dimension 2: Strategic Leverage

How much does this compound with what the company already has?

| Score | Anchor | Example |
|---|---|---|
| 1 | No connection to existing products, expertise, or strategic bets | Requires new domain expertise, new market, new tech stack |
| 2 | Tangential — uses some in-house skills but doesn't compound anything | We could build it, but so could any competent dev shop |
| 3 | Reinforcing — builds on existing infrastructure or market position | Uses our smart contract expertise; targets a segment we already serve |
| 4 | Amplifying — strengthens an existing product or opens a new segment for the portfolio | Adds a feature that increases DEX retention; opens a new geography for the wallet |
| 5 | Unlocking — creates a platform or capability that makes future products cheaper/faster | Builds shared infrastructure (identity, compliance engine) that 3+ other products need |

---

## Dimension 3: Revenue Velocity

How fast does money flow once the product ships?

| Score | Anchor | Example |
|---|---|---|
| 1 | Revenue model unclear, or requires large user base before any money flows | "We'll monetise once we have scale" |
| 2 | Revenue possible at launch but likely negligible for 6+ months | Freemium with low conversion expectation; marketplace needing liquidity |
| 3 | Meaningful revenue within 3 months of launch if adoption is decent | Subscription model with identified early segment; transaction fees on existing flow |
| 4 | Revenue from day one with identified early customers | Design partners ready to pay; bolt-on to existing paid product |
| 5 | Pre-sold or LOI-backed — revenue is waiting for the product | Signed commitments; pre-sale revenue already collected |

---

## Dimension 4: Competitive Window

Is there time pressure to act now, or can this wait?

| Score | Anchor | Example |
|---|---|---|
| 1 | No time pressure — this market will be here in 2 years | Stable problem, no competitors moving, no regulatory change |
| 2 | Competitors are circling but haven't shipped yet | Heard rumours; saw a competitor's blog post; market is warming |
| 3 | Early movers exist but haven't locked up the market | 1–2 competitors live but market is still forming; switching costs are low |
| 4 | Clear window — regulatory change, new chain launch, or market shift creates a now-or-never moment | New L1 launching in 3 months; regulation taking effect in 6 months |
| 5 | We have a specific, time-bound advantage — partnership, first-mover on a new chain, regulatory head start | Signed partnership pending; exclusive early access to a new ecosystem |

---

## Ranking Methodology

### Rule 1: No Dimension Below 2

A score of 1 on any dimension is a flag — it means the project is betting blind on that axis. It doesn't auto-kill, but requires an explicit "we accept this risk because..." statement in the business case.

### Rule 2: Rank by Minimum Score, Then Break Ties by Sum

The weakest dimension is the biggest risk. A project that's 3/3/3/3 (min=3, sum=12) is a better bet than one that's 1/5/5/5 (min=1, sum=16) — the second one has a hole that could sink it.

**Ranking algorithm**:
1. Sort by minimum scorecard dimension (descending — higher min = lower risk)
2. Break ties by sum (descending — higher sum = stronger overall)
3. If still tied, preference to higher Revenue Velocity (money sooner is better)

### Example

| Project | Demand | Leverage | Revenue | Window | Min | Sum | Rank |
|---|---|---|---|---|---|---|---|
| Project A | 4 | 4 | 4 | 3 | 3 | 15 | 1 |
| Project C | 3 | 5 | 3 | 3 | 3 | 14 | 2 |
| Project B | 3 | 3 | 4 | 3 | 3 | 13 | 3 |
| Project E | 4 | 3 | 5 | 1 | 1 | 13 | 4 |
| Project D | 2 | 4 | 2 | 5 | 2 | 13 | 5 |

Project E sums higher than D but ranks lower because that 1 on Competitive Window means there's no urgency — so why spend team bandwidth now?

## When Scores Update

The scorecard is not a one-time exercise. Scores update as new information arrives:

| Event | What changes |
|---|---|
| Demand validation results (Step 2.5) | Demand Confidence score updates based on real signal |
| Competitor ships a similar product | Competitive Window may increase (urgency) or decrease (too late) |
| New partnership or chain launch | Strategic Leverage and Competitive Window may increase |
| Tech spike reveals complexity | Buildable filter may flip to Fail |

When a score changes, the project's rank changes. A top-ranked project that comes back with weak demand signal drops. The ranking is a living prioritisation tool, not a snapshot.

## Relationship to Other Pipeline Steps

- **Step 2.3** (Quick Business Case): Scorecard is first populated here
- **Step 2.5** (Demand Validation): Demand Confidence score updates with real evidence
- **Step 2.7** (Shark Tank Gate): Panel receives the scorecard as part of the memo — gives them a structured basis for go/no-go across the portfolio
- **Portfolio reviews**: Scorecard enables cross-project comparison at any point in the pipeline
