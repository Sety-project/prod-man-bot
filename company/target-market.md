---
title: Target Market
---

# Target Market

Because the company runs multiple simultaneous products across different domains, there is no single ideal customer profile (ICP). This file defines:

1. The **market entry philosophy** that applies to all products
2. The **known market segments** relevant to our domain expertise — each with ICP characteristics that new products can draw from or adapt
3. A note on how individual projects should use this file

Individual projects must define their own specific ICP in `02-problem-statement.md`, drawing on whichever segment(s) apply. A project targeting a segment not listed here is not disqualified — but it must make an explicit case for why the company can win there.

---

## Market Entry Philosophy

Every product must explicitly choose one of these two entry modes and defend it:

**Mode A — Underserved geography**: A market where TradFi infrastructure is poor, expensive, or absent. Crypto and blockchain-native financial tools offer a step-change improvement over what's available. Entry friction is regulatory — must be cleared first.

**Mode B — Mature market, cannibalisation**: An established market where an existing player is vulnerable to disruption — either because they haven't adopted blockchain/crypto where it creates genuine advantage, or because a specific customer segment is underserved by the incumbent's product.

There is no "build it and they'll come." Each product must name the market entry mode and explain why now, why us, and why this wedge.

---

## Known Market Segments

### Segment 1: Retail DeFi / Democratised Finance Users

**Who they are**: Individual investors — from crypto-native to curious mainstream — who want access to financial instruments, yield, or asset classes that have historically been restricted to institutional or accredited investors.

**The pattern our DEX proves**: Commodities trading was locked behind institutional access. Tokenisation removed the gatekeeping. Retail users gained access to a new asset class. The product abstracted the complexity; the blockchain enabled the access.

**ICP characteristics**:
- Self-directed investor; comfortable with digital wallets or willing to learn
- Motivated by access to better yield, diversification, or previously inaccessible assets
- Pain: existing platforms are complex, expensive, or simply don't offer this product
- Success metric: portfolio performance, access to new asset classes

**Revenue models that work here**: Transaction/trading fees, spread, subscription for premium data/features

**Regulatory watch**: Financial instrument regulations (MiFID II, SEC, etc.) apply depending on geography and asset class. Never assume retail finance is unregulated.

---

### Segment 2: Crypto-Native / Web3 Power Users

**Who they are**: Users who actively manage wallets, track new chain launches, participate in DeFi protocols, and adopt new on-chain products early. The wallet app's core early segment.

**ICP characteristics**:
- High crypto literacy; uses hardware wallets, tracks gas, understands slippage
- Motivated by yield optimisation, early access, ecosystem positioning (airdrops, governance)
- Pain: fragmentation across chains, slow integrations when new chains launch, wallet UX that doesn't keep up
- Success metric: portfolio value, minimised friction across chains

**Revenue models that work here**: Subscription (power features), transaction fees, premium integrations

**Regulatory watch**: Lower regulatory bar for pure wallet/DeFi tooling, but custody rules, travel rule, and AML still apply at certain transaction thresholds.

---

### Segment 3: Gaming — Players with Digital Asset Ownership Interest

**Who they are**: Gamers (especially mid-core to hardcore) who play games where in-game items have real or perceived value, and who want real ownership, tradability, or portability of those assets.

**ICP characteristics**:
- Plays games with economies (items, characters, land, currencies)
- Motivated by real ownership over earned/purchased assets; trading; portability across games
- Pain: items locked to a single game/platform, no secondary market, no proof of ownership
- Success metric: asset value, trading volume, cross-game utility

**Revenue models that work here**: Marketplace fees, primary sales, royalties on secondary trading

**Regulatory watch**: In-game currencies and NFTs increasingly attract gaming commission and gambling regulation attention in certain geographies. Loot box mechanics especially. Check jurisdiction.

---

### Segment 4: Creators, Artists, and Cultural IP Owners

**Who they are**: Individual artists, musicians, writers, and studios who create IP and want new models for monetisation, provenance, royalties, and direct fan relationships — without intermediaries taking most of the margin.

**ICP characteristics**:
- Creates content/IP with a fanbase or collector audience
- Motivated by higher revenue share, direct fan relationships, verifiable provenance, automated royalties
- Pain: platforms (Spotify, galleries, labels) capture the economics; no verifiable provenance; no secondary market royalties
- Success metric: revenue per piece, fan engagement, royalty income over time

**Revenue models that work here**: Platform fee on primary sales, royalty percentage on secondary sales, subscription tooling

**Regulatory watch**: NFTs tied to financial returns may be classified as securities in some jurisdictions. "Art" NFTs are generally lower risk but this is evolving. Check per-geography.

---

### Segment 5: Underserved Geography — Financial Services

**Who they are**: Individuals or small businesses in markets where TradFi is expensive, inaccessible, or absent — typically emerging markets in Southeast Asia, Africa, Latin America, or Eastern Europe.

**ICP characteristics**:
- Unbanked or underbanked, or facing very high costs for remittance/payments/savings
- Mobile-first; may have crypto but limited TradFi access
- Motivated by cheaper and faster remittance, access to stable savings (stablecoins), or basic payment rails
- Success metric: cost savings vs. existing alternatives, speed of transaction

**Revenue models that work here**: Transaction fees (must undercut incumbents significantly), FX spread, subscription for premium features

**Regulatory watch**: **Highest regulatory complexity in the portfolio.** Each geography has its own licensing requirements for payments, remittance, and financial services. This is the segment most likely to require a compliance-first approach before any product decisions are made. Engage the compliance resource before Step 2 gates for any product targeting this segment.

---

### Segment 6: B2B — Protocol / Ecosystem Partners

**Who they are**: New L1/L2 chains, DeFi protocols, or blockchain ecosystems that need tooling, wallet integrations, developer infrastructure, or liquidity/user distribution to grow their ecosystem.

**ICP characteristics**:
- A new chain or protocol that has launched or is about to launch
- Motivated by user acquisition, developer adoption, liquidity bootstrapping, and ecosystem tooling
- Pain: they can build the chain, not the products their users need; distribution is hard; early ecosystem is sparse
- Success metric: developer/user adoption metrics, TVL, wallet installs

**Revenue models that work here**: Licensing, revenue share on ecosystem transactions, integration fees, grant-funded (ecosystem grants from the chain's foundation)

**Regulatory watch**: Varies significantly by what the tooling enables. Protocol infrastructure is lower risk than products that touch end-user funds.

---

## How to Use This in a Project

When filling in `02-problem-statement.md` and `04-project-overview.md`:

1. **Identify which segment(s) your product targets** — or make a case for a new segment
2. **Adapt the ICP to be more specific** — the segments above are starting points; each product needs a named, specific user
3. **State the market entry mode** (Mode A or Mode B) explicitly
4. **Reference the regulatory watch for your segment** — the Devil's Advocate will probe this at Step 2

If the product spans multiple segments (e.g. B2B2C — selling infrastructure to protocol partners who serve retail users), define both the buyer ICP and the end-user ICP separately.
