# COSMOS EXPLORER
## Success Criteria

**Project Name:** Cosmos Explorer  
**Document Type:** Success Criteria  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Purpose

This document defines the measurable conditions for completing Stage 1 and releasing the first usable MVP.

A **success criterion** is a specific condition that can be evaluated as passed or failed. It removes ambiguity from decisions about whether a product or stage is ready.

The release rule is:

**All P0 criteria must pass before the MVP is released for validation.**

The minimum validation evidence is:

**At least 5 representative users.**

## 2. Stage 1 Completion Criteria

Stage 1 — Product Foundation is complete only when:

| Criterion | Evidence | Status |
|---|---|---|
| Product vision is approved | [01_PROJECT_VISION.md](./01_PROJECT_VISION.md) | Required |
| Problem statement is approved | [02_PROBLEM_STATEMENT.md](./02_PROBLEM_STATEMENT.md) | Required |
| Goals and objectives are approved | [03_PRODUCT_GOALS_AND_OBJECTIVES.md](./03_PRODUCT_GOALS_AND_OBJECTIVES.md) | Required |
| Target users and personas are approved | [04_TARGET_USERS_AND_PERSONAS.md](./04_TARGET_USERS_AND_PERSONAS.md) | Required |
| Scope and MVP are approved | [05_SCOPE_AND_MVP.md](./05_SCOPE_AND_MVP.md) | Required |
| Product features are approved | [06_PRODUCT_FEATURES.md](./06_PRODUCT_FEATURES.md) | Required |
| User journeys are approved | [07_USER_JOURNEY_MAP.md](./07_USER_JOURNEY_MAP.md) | Required |
| Success criteria are approved | This document | Required |
| Evidence gaps are explicit | Problem statement and persona documents | Required |
| MVP boundaries are unambiguous | Scope and feature documents | Required |
| No unresolved decision blocks implementation planning | Review notes and approvals | Required |

All criteria in this table must pass before Stage 1 is declared complete.

## 3. MVP Release Gate

The MVP cannot be released for validation until every P0 criterion passes.

### 3.1 Core Experience

| ID | P0 criterion | Pass condition |
|---|---|---|
| P0-01 | Saturn journey is available | A first-time user can start and complete the guided journey |
| P0-02 | 3D visualization is usable | Saturn is recognizable and the default view is stable |
| P0-03 | Basic controls work | Rotate, zoom, and reset are available and functional |
| P0-04 | Guided facts are complete | 4-6 reviewed facts are presented in sequence |
| P0-05 | Source verification is available | 100% of core facts have credible source context |
| P0-06 | Simplification is disclosed | Major visual limitations are visible and accurate |
| P0-07 | Completion summary exists | 2-3 key ideas are summarized accurately |
| P0-08 | Responsive layout works | Core journey works on agreed supported browsers and viewport sizes |
| P0-09 | Core accessibility passes | No unresolved critical keyboard or screen-reader blocker |
| P0-10 | Critical defects are resolved | 0 unresolved critical defects |
| P0-11 | Scientific review passes | 0 unresolved factual errors in reviewed MVP content |
| P0-12 | Performance target passes | Core page shows meaningful content within 3 seconds on a standard broadband connection |

### 3.2 Supporting Quality

| ID | P0 criterion | Pass condition |
|---|---|---|
| P0-13 | Error recovery works | 3D, source, and control failures provide clear recovery |
| P0-14 | Data collection is responsible | Only necessary events are recorded and the approach is documented |
| P0-15 | Documentation exists | Setup, architecture, source process, limitations, and testing are documented |
| P0-16 | Scope remains controlled | No unapproved feature has been added to the MVP |
| P0-17 | Core journey remains independent | Authentication or profile access does not block Saturn exploration |

If any P0 criterion fails, the MVP remains unreleased until the issue is fixed or the scope decision is formally revised and approved.

## 4. Validation Evidence Criteria

The MVP must be tested with at least **5 representative users** from the approved target audience.

### 4.1 Required test activities

For each participant:

1. Complete the core journey without developer coaching.
2. Rotate, zoom, and reset the 3D view.
3. Follow the guided fact sequence.
4. Verify at least one source.
5. Answer 3 basic learning questions.
6. Rate engagement and return intent.
7. Describe any confusion, hesitation, or error.

### 4.2 Required evidence record

The test record must include:

- Participant group and relevant prior knowledge.
- Task completion and time.
- Errors and recovery actions.
- User comments without unnecessary personal information.
- Learning answers.
- Engagement and return-intent ratings.
- Accessibility observations.
- Source trust observations.
- Known limitations of the test.

No claim should be based on a single positive comment or an invented result.

## 5. 12-Week Success Targets

The following targets apply after the MVP is usable and tested with at least 5 representative users.

| Category | Target | Evidence |
|---|---:|---|
| Guided journey completion | At least 70% | Task completion records |
| Engagement rating | At least 70% rate 4/5 or higher | Standardized rating |
| Return intent | At least 60% say they would return | Standardized question |
| Core journey time | Median under 5 minutes | Recorded task time |
| Basic learning | At least 70% answer 2 of 3 questions correctly | Learning assessment |
| Source awareness | At least 70% identify that facts have sources | User response |
| Confidence | At least 60% report increased confidence | Standardized question |
| Source coverage | 100% of core facts sourced or reviewed | Content audit |
| Scientific accuracy | 0 unresolved factual errors | Scientific review |
| Core journey reliability | At least 90% successful completion in supported browsers | Test results |
| Critical defects | 0 unresolved critical defects | Test and defect log |
| Critical accessibility blockers | 0 unresolved blockers | Accessibility review |

These targets are initial hypotheses. They may be revised after a documented baseline, but changes must be approved and must not hide a failed P0 criterion.

## 6. Stage 1 Exit Decision

The product foundation stage is considered successful when:

- Every Stage 1 document is approved.
- The MVP scope is narrow and explicit.
- Authentication and profiles are included only as P1 and do not change the P0 core journey.
- The problem, user, goals, features, and journey are internally consistent.
- Assumptions and validation gaps are visible.
- The MVP release gate is measurable.
- The team knows what to build first and what to defer.
- No unresolved decision prevents implementation planning.

If these conditions are not met, Stage 1 remains incomplete.

## 7. MVP Decision Outcomes

### Proceed

Proceed when:

- All P0 criteria pass.
- Minimum validation evidence is collected.
- Results show that the core journey is usable and understandable.
- Critical scientific, accessibility, and reliability issues are resolved.

### Improve and Retest

Improve and retest when:

- P0 criteria pass but a success target is missed.
- Users understand the product but encounter avoidable friction.
- Learning or engagement is weaker than expected.
- Evidence is insufficient to make a confident decision.

### Reduce Scope

Reduce scope when:

- The MVP cannot meet P0 criteria within the 12-week horizon.
- A feature is consuming resources without supporting the core hypothesis.
- The product is becoming a broad catalog instead of a guided experience.

### Stop or Reframe

Stop or reframe when:

- Users do not understand or value the core journey.
- Scientific trust cannot be maintained.
- The chosen scope does not solve a validated problem.
- Evidence contradicts the current assumptions.

## 8. Definition of Done for Stage 1

Stage 1 is done when:

- [x] Tasks 0.1 through 0.8 have approved deliverables.
- [x] The documents use consistent terminology and scope.
- [x] P0 features and acceptance criteria are clear.
- [x] The 12-week measurement plan is usable.
- [x] The MVP release gate is strict and measurable.
- [x] The next implementation decision has enough evidence to proceed.

**Status:** Approved.
