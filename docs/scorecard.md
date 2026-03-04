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

### Tier 2: Six Strategic Dimensions (Scored 1–5)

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

## Dimension 5: Capital Efficiency

How much investment is required before meaningful revenue flows?

| Score | Anchor | Example |
|---|---|---|
| 1 | High capital requirement before any revenue — substantial build, infrastructure, regulatory, or audit spend before monetisation is possible | Smart contract audit required pre-launch; regulatory licence must be obtained; >3 months build before first revenue transaction |
| 2 | Moderate upfront investment; payback period likely 12+ months at base case | Significant feature build required; B2B sales cycle extends time to first revenue |
| 3 | Reasonable investment; payback within 6–12 months at base case | Standard SaaS or DeFi build; early customers identified; clear monetisation path from launch |
| 4 | Low capital requirement; rapid payback; revenue flows within 3–6 months of greenlight | Small scope, identified early adopters, low CAC; lean team sufficient |
| 5 | Minimal capital to revenue; POC itself is revenue-generating or pre-sales offset build cost | Pre-sold before build starts; bolt-on to existing product with existing customers |

**Note**: Capital Efficiency scores below 3 don't kill a project — but they require the team to name the capital requirement explicitly and the panel to confirm the company can absorb it. A score of 1 without a named funding plan is a blocker.

---

## Dimension 6: Competitive Intensity

How hard is it to win and maintain position in this market?

| Score | Anchor | Example |
|---|---|---|
| 1 | Extremely high intensity — established players with strong moats, locked distribution, and the resources to respond aggressively | Competing directly with Binance, Uniswap, or an entrenched incumbent with ecosystem lock-in |
| 2 | High intensity — multiple funded competitors with significant resources; entry requires clear differentiation AND speed to matter | Market has 3–5 funded players; switching costs are low; customer loyalty is to features not brand |
| 3 | Moderate intensity — some established players but market is forming; differentiation is achievable with focused execution | 1–2 players live but not dominant; market still forming; underserved segment identified |
| 4 | Low intensity — fragmented market, early stage, or underserved geography; winner not yet determined | Many small players with no standout; or geographic/segment gap with no direct competitor |
| 5 | Effectively uncontested — new category, exclusive positioning, or structural advantage the competition cannot easily replicate | First-mover in a new chain ecosystem; regulatory head start; exclusive partnership that blocks competitors |

**Note**: Score direction is "how easy is it for us to win" — higher is better. A score of 1 means the market is very hard to crack; a 5 means we have effectively clear water. This is distinct from Competitive Window (timing) — a market can be urgent (high Window score) but also extremely hard to win (low Intensity score).

---

## Ranking Methodology

### Rule 1: No Dimension Below 2

A score of 1 on any dimension is a flag — it means the project is betting blind on that axis. It doesn't auto-kill, but requires an explicit "we accept this risk because..." statement in the business case.

### Rule 2: Rank by Minimum Score, Then Break Ties by Sum

The weakest dimension is the biggest risk. A project that's 3/3/3/3/3/3 (min=3, sum=18) is a better bet than one that's 1/5/5/5/5/5 (min=1, sum=26) — the second one has a hole that could sink it.

**Ranking algorithm**:
1. Sort by minimum scorecard dimension (descending — higher min = lower risk)
2. Break ties by sum (descending — higher sum = stronger overall)
3. If still tied, preference to higher Revenue Velocity (money sooner is better)

### Example

| Project | Demand | Leverage | Revenue | Window | Cap Eff | Comp Int | Min | Sum | Rank |
|---|---|---|---|---|---|---|---|---|---|
| Project A | 4 | 4 | 4 | 3 | 3 | 4 | 3 | 22 | 1 |
| Project C | 3 | 5 | 3 | 3 | 4 | 3 | 3 | 21 | 2 |
| Project B | 3 | 3 | 4 | 3 | 3 | 3 | 3 | 19 | 3 |
| Project E | 4 | 3 | 5 | 1 | 4 | 5 | 1 | 22 | 4 |
| Project D | 2 | 4 | 2 | 5 | 2 | 3 | 2 | 18 | 5 |

Project E sums higher than A but ranks lower because that 1 on Competitive Window means there's no urgency — so why spend team bandwidth now?

---

## Conviction / Data Quality Layer

Every scorecard output carries two separate assessments:

1. **The score** — what the evidence suggests about the dimension (1–5)
2. **The conviction** — how reliable that score is given the quality of available information

These are not the same thing. A project can score 4 on Demand Confidence but have Low conviction in that score because it's based on secondhand market data rather than direct customer conversations. A panel that only sees the score is missing half the picture.

### Conviction Ratings

| Rating | Meaning | Typical basis |
|---|---|---|
| **High** | Strong evidence base; score would be stable with more research | Validated user data, signed LOIs, confirmed competitor facts, direct market evidence |
| **Medium** | Reasonable inference from indirect evidence; score could shift with new information | Forum posts, competitor public data, team experience, adjacent market data |
| **Low** | Based on assumption or limited data; score is directional, not reliable | Internal hypothesis, no external validation, significant knowledge gaps |
| **Insufficient** | The bot cannot assess this reliably; human input or external research required before this score should be trusted | No comparable data, novel market, jurisdiction-specific regulatory questions, internal relationship data |

### Applying Conviction Ratings

Each scorecard dimension should include a conviction rating:

```
| Demand Confidence | 4 | Medium | Based on competitor traction data; no direct customer conversations yet |
```

When multiple dimensions have Low or Insufficient conviction, the overall classification should be downgraded one level (e.g. Strong → Conditional) with a note explaining what information would restore confidence.

### What to flag explicitly

The bot must proactively flag `[DATA GAP: ...]` when:
- A score is based on a single data point or internal assumption
- The market is novel enough that no comparable data exists
- The assessment depends on information only the team or their network could know (existing partner relationships, internal conversations, known regulatory nuance)
- A dimension scores Insufficient conviction — the bot should name exactly what data would resolve it

**Conviction is not a quality failure** — it's useful information. A business case full of Medium-conviction scores is honest and actionable. A business case with no conviction ratings is false precision.

---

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

- **Step 2.3** (Quick Business Case): All six dimensions are first populated here. Conviction ratings are set alongside scores. `[DATA GAP]` tags appear wherever the bot is inferring rather than knowing.
- **Step 2.5** (Demand Validation): Demand Confidence score (and conviction) updates with real signal. Capital Efficiency may also update if CAC data changes the payback picture.
- **Step 2.7** (Shark Tank Gate): Panel receives the full scorecard including conviction ratings — they should treat Low or Insufficient conviction scores as open questions requiring human judgement, not as settled assessments.
- **Portfolio reviews**: Scorecard enables cross-project comparison at any point in the pipeline. Six dimensions plus conviction ratings give the portfolio view more resolution than four dimensions alone.
