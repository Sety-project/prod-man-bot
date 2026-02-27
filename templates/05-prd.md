---
title: PRD
---

# Product Requirements Document (PRD)

> **Pipeline**: Step 6 of 9\
> **Purpose**: Full product requirements with enough precision that a developer can build without guessing.\
> **Debate required**: CPO, PM, UX (Tech Lead reviews non-functional requirements)

---

## Overview

**Project**: [Name]
**Version**: 0.1
**Status**: Draft / In Review / Approved
**Owner**: PM
**Last updated**: [date]

---

## Background

[2–3 sentences summarising the problem and solution from earlier steps. Anyone reading this document should understand context without needing the prior artifacts.]

---

## Goals

**Primary goal**: [What this product/feature achieves — tied to success metric from Project Overview]

**Secondary goals**:
- [Goal 2]
- [Goal 3]

**Non-goals** (explicitly not trying to achieve):
- [Non-goal 1]
- [Non-goal 2]

---

## User Requirements

For each requirement, specify: who needs it, what it does, and how we verify it's done.

### Functional Requirements

#### REQ-001: [Requirement name]
- **User**: [Role from User Stories]
- **Description**: [What the system must do]
- **Acceptance criteria**:
  - [ ] Given [context], when [action], then [result]
  - [ ] [Edge case]
- **Priority**: Must / Should / Could

#### REQ-002: [Requirement name]
- **User**:
- **Description**:
- **Acceptance criteria**:
  - [ ]
- **Priority**:

_(Add as many REQ-### entries as needed)_

---

### Non-Functional Requirements

#### NFR-001: Performance
- [e.g. Page load under 2s on 4G for 95th percentile users]
- [e.g. API response under 500ms for search queries]

#### NFR-002: Security
- [e.g. All user data encrypted at rest]
- [e.g. Auth required for all data-modifying operations]
- [e.g. No PII stored beyond X retention period]

#### NFR-003: Reliability
- [e.g. Core workflow available 99.5% uptime]
- [e.g. Error states handled gracefully with user-facing message]

#### NFR-004: Accessibility
- [e.g. WCAG 2.1 AA compliance for all interactive elements]

#### NFR-005: [Other]

---

## UX Requirements

### Key Flows

**Flow 1: [Name]**
1. [Step 1]
2. [Step 2]
3. [Step 3]
_Success state_: [What the user sees when successful]
_Error state_: [What the user sees when something fails]
_Empty state_: [What the user sees on first use]

**Flow 2: [Name]**
_(Repeat for each key flow)_

### UX Principles for This Project
- [e.g. First-time users must be able to complete core flow without help docs]
- [e.g. Error messages must explain what to do, not just what went wrong]

---

## System Behaviour

### Edge Cases

| Scenario | Expected behaviour |
|---|---|
| [User submits empty form] | [Validation message, no submission] |
| [Network error mid-flow] | [State preserved, retry option shown] |
| [Concurrent access by two users] | [Last write wins / conflict resolution] |

### Data Requirements

| Data point | Type | Validation | Notes |
|---|---|---|---|
| [Field name] | [string/int/etc] | [Rules] | [e.g. PII?] |

---

## Out of Scope

The following are explicitly out of scope for this version:
- [Item 1 — and why]
- [Item 2 — and why]

---

## Open Questions

| Question | Owner | Due |
|---|---|---|
| [Question 1] | [Person/TBD] | [date] |

---

## Debate Record

| Persona | Verdict | Key concern |
|---|---|---|
| CPO | | |
| PM | | |
| UX | | |
| Tech Lead | | |

**Gate**: [ ] No open requirements TBDs [ ] PM approves completeness [ ] Proceed to Step 7 approved
