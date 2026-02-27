---
title: Debate Log — Decentralised Social
---

# Debate Log — Decentralised Social

> **Project**: Decentralised Web3 Social Media Platform\
> **Slug**: `decentralised-social`\
> **Created**: 2026-02-18

---

## Step 1 — Idea Brief Debate

**Date**: 2026-02-18
**Participating personas**: CPO, PM
**Artifact under review**: `01-idea-brief.md`

---

### CPO Perspective

I have significant concerns about strategic fit and commercial viability here. Let me be direct.

**Strategic alignment is weak.** The company's strategic bets are tokenised assets, DeFi, new chain ecosystems, and underserved geographies. Social media doesn't connect to any of these. Our domain expertise is in DeFi, capital markets, smart contracts, and trading infrastructure — not social graph mechanics, content recommendation, or community moderation. We'd be entering a space where our existing moat provides almost no advantage.

**The competitive landscape is brutal and crowded.** Lens Protocol (Aave team, well-funded), Farcaster (a]16z-backed, growing), Bluesky (ex-Twitter team), and Nostr (grassroots, large community) are all ahead of us with years of development, established communities, and protocol-level network effects already forming. Entering this space now means competing with well-funded, purpose-built teams who have a multi-year head start. What is our specific wedge? "Decentralised social but we build it too" is not a differentiation strategy.

**Network effects are the moat in social — and we have none.** Social platforms are winner-take-most markets. The value of the product is entirely dependent on who else is on it. Starting from zero users against established alternatives is the hardest cold-start problem in tech. This is not like a DEX where liquidity can be bootstrapped with incentives and the product has standalone utility — a social platform with no users is literally worthless.

**Revenue at MVP is extremely challenging.** Social platforms historically monetise through ads (requires massive scale), data (antithetical to the decentralised premise), or transactions (requires high engagement volume). At MVP scale with <1000 users, none of these produce meaningful revenue. Saying "transaction fees on content minting" sounds clean but requires users to pay to post — which is the opposite of how social platforms achieve adoption. This directly violates our "revenue from day one" principle unless we can articulate a model that works at tiny scale.

**Opportunity cost is high.** Building this means NOT building something in our sweet spot — DeFi tooling, tokenised asset products, chain ecosystem infrastructure — where we have genuine expertise and competitive advantage.

**Verdict**: **Oppose** — unless a specific, defensible niche and a working-at-small-scale revenue model can be articulated. The idea as stated ("Facebook/Instagram but decentralised") is too broad, too competitive, and too far from our strengths. If this were narrowed to something like "decentralised social layer for DeFi communities" or "on-chain reputation and social graph for traders" — something that leverages our DeFi expertise — I'd reconsider. But "general-purpose decentralised social media" is not a bet I'd make with our resources and timeline.

---

### PM Perspective

I'm going to focus on the specificity and buildability of this idea, and I have serious gaps to flag.

**The user problem is real but generic.** Yes, users don't own their data on centralised platforms. Yes, censorship is a concern for some. But this has been a known problem for a decade and the vast majority of users have demonstrated through behaviour that convenience, network presence, and content quality outweigh ownership concerns. The brief needs to identify a *specific* user for whom this pain is acute enough to change behaviour — not a general sentiment about data ownership.

**The "who" is too broad.** The brief suggests crypto-native users and creators, but these are two very different ICPs with different needs, different workflows, and different willingness to pay. Crypto-native users might want on-chain social for status signalling and DeFi coordination. Creators want monetisation tools and audience access. A single MVP cannot serve both well. Which one is the primary user, and what is their specific job-to-be-done?

**Scope is undefined and terrifying.** "A social media platform like Facebook or Instagram" is one of the most complex products ever built. Even a minimally viable social product requires: user profiles, content creation, feeds/discovery, social connections, notifications, content moderation, and mobile-quality performance. In a decentralised architecture, each of these is significantly harder. The brief's open question about "what's the 3-month slice" is the right question, but I don't see an obvious answer — every feature depends on every other feature for a social product to feel usable.

**Content moderation is an unresolved requirement, not a nice-to-have.** Any platform that allows user-generated content must handle illegal material (CSAM, terrorism content, copyright violation). "Decentralised" doesn't exempt you from the law. If content is immutable and on-chain, the moderation problem becomes harder, not easier. This is both a legal and a product requirement, and it needs an answer before Step 2.

**Assumptions 1 and 5 are the most dangerous.** The idea lives or dies on whether (1) enough users actually switch platforms for ownership benefits, and (2) a revenue model exists that works at small scale with 100%+ margin. Both are unvalidated and both have significant counter-evidence from the market (existing decentralised social platforms have struggled with both).

**Data and privacy requirements are complex.** Even in a decentralised architecture, there are implications for GDPR right-to-erasure (immutability conflicts directly with this), data residency requirements, and user consent for on-chain data visibility. These aren't edge cases — they're core architecture decisions.

**Verdict**: **Conditional support** — the idea can proceed to Step 2 only if:
1. The target user is narrowed to ONE specific segment with a named, acute pain point
2. A candidate revenue model is proposed that works at <1000 users with 100%+ gross margin
3. The scope is narrowed from "Facebook but decentralised" to a specific, testable hypothesis about one social behaviour that benefits from decentralisation
4. Content moderation approach is at least hypothesised (not solved, but acknowledged as a first-class design constraint)

---

### Tensions

1. **CPO opposes; PM conditionally supports.** The CPO sees this as fundamentally outside the company's strategic sweet spot and competitive advantage. The PM sees a path forward *if* the scope is radically narrowed — but acknowledges the current framing is too broad.
2. **Revenue model vs. user adoption.** Charging users to interact on a social platform kills adoption. Free usage kills the "revenue at MVP" principle. This is not just a pricing question — it's a fundamental product design tension for decentralised social.
3. **Decentralisation vs. moderation.** Immutability is a feature of the idea; content moderation is a legal requirement. These are in direct tension and need an architectural resolution.
4. **Network effects vs. 3-month timeline.** Even if the product is built, a social platform with no users provides no value. Bootstrapping a network in 3 months is an entirely separate challenge from building the product.

---

### Synthesis

The idea as stated — "a decentralised web3 social media platform like Facebook or Instagram" — is **too broad, too competitive, and misaligned with the company's core strengths** to proceed in its current form. The company has deep DeFi and blockchain expertise but no social product experience, and would be entering a crowded space against well-funded, purpose-built competitors with multi-year head starts.

However, there may be a viable narrower idea buried in here — specifically, a **decentralised social layer that serves the company's existing DeFi and crypto-native audience**. Something like on-chain reputation for DeFi traders, a social feed for tokenised asset communities, or creator monetisation tooling for crypto-native audiences could leverage existing strengths and serve a specific, reachable user base.

**Recommended path forward**: The idea needs significant re-scoping before it can proceed to Step 2. The user should consider:
1. **Narrowing to a DeFi-adjacent social niche** where the company's expertise creates a genuine advantage
2. **Defining one specific social behaviour** that benefits from decentralisation (not a whole platform)
3. **Proposing a revenue model** that works at small scale without requiring ad-supported mass adoption

---

### Gate: Proceed?

- **Conditional** — proceed with stated modifications:
  1. Narrow the target from "general social platform" to a specific niche where company expertise applies (DeFi social, trader reputation, crypto-creator tools)
  2. Define a single target user with an acute, specific pain point
  3. Propose at least one candidate revenue model compatible with small-scale launch and 100%+ gross margin
  4. Acknowledge content moderation and GDPR/immutability tensions as first-class design constraints for Step 2
  5. Provide a competitive differentiation argument — what does this do that Lens, Farcaster, and Bluesky don't?

> **Decision needed from user**: Do you want to re-scope this idea along the lines suggested (DeFi-adjacent social niche) and proceed to Step 2, or do you want to pursue the broader "decentralised Facebook" thesis as-is? The CPO's opposition stands unless the scope narrows.
