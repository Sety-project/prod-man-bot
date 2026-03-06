---
title: Debate Log — RWA Perps
---

# Debate Log — RWA Perps

_Running record of all persona debates, gate verdicts, and key decisions._

---

## Step 1 — Idea Brief Debate (2026-03-06)

**Participating personas**: CPO, PM

### CPO Perspective

RWA Perps hits the right notes strategically. We already run a tokenised commodities DEX — this is a natural adjacent product that monetises the same user base with higher-margin derivative activity. Perps carry significantly higher fee revenue than spot trading (funding rates + trading fees), and the "RWA" angle gives us a genuine differentiation story vs. crypto-only perp DEXes like dYdX and GMX. The company's DeFi and EVM depth means this isn't a greenfield capability build — we're extending existing domain expertise. The question I want answered at Step 2: is the wedge specific enough? "RWA perps" is a category, not a wedge. We need to name *which* RWA assets, *why those*, and *which user* has the sharpest pain today. Vague TAM stories about "all RWAs" die at funding panels. **Verdict**: Conditional support — proceed to Step 2 with a sharp ICP and explicit asset selection rationale.

### PM Perspective

The idea is clearly stated but needs significant decomposition before it's buildable. Key ambiguities I'm flagging now: (1) Which specific RWA price feeds are we targeting — commodities (gold, oil), equities (S&P 500), forex, real estate? Each has a different oracle landscape and a different user. (2) What is the liquidity model — peer-to-pool (GMX-style), order book (dYdX-style), or synthetic/virtual AMM? This isn't a UX detail — it determines the entire architecture and the liquidity bootstrap problem. (3) Who are the counterparty liquidity providers — protocol LPs, market makers, or treasury? These are not Step 1 questions to answer, but they are Step 2 questions that must be answered before user stories can be written. The brief correctly leaves them open. **Verdict**: Support — brief is appropriately scoped for Step 1; open questions are correctly identified and should carry to Step 2.

### Tensions

None at Step 1. Both personas agree the brief is complete enough to advance. CPO wants sharper ICP specificity brought into Step 2; PM wants the liquidity model clarified before user stories are possible. Both are Step 2 tasks, not blockers here.

### Synthesis

The idea brief is complete. It correctly frames a specific product shape (perp DEX), identifies the underlying problem (no onchain leveraged RWA exposure), and names the key assumptions requiring validation. Strategic fit with company expertise and existing products is high. Open questions on asset selection, oracle sourcing, and liquidity model are appropriate Step 2 work. Proceed to Step 2.

### Gate: Proceed?

**Yes** — Step 1 complete. Brief captures intent. Advance to Step 2 (Problem Statement).

---
