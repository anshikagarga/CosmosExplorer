# COSMOS EXPLORER
## User Journey Map

**Project Name:** Cosmos Explorer  
**Document Type:** User Journey Map  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Purpose

This document maps the main end-to-end user journeys for the approved MVP.

A **user journey** describes how a user moves from a starting goal to a completed outcome through a product. It includes actions, system responses, decisions, errors, and recovery paths.

The primary journey is designed for **Aarav**, the technology and coding learner. It must also remain understandable for **Meera** and credible for **Kabir**.

## 2. Journey Scope

The MVP journey map covers:

1. The primary Saturn exploration journey.
2. Source verification from a guided fact.
3. Core interaction and content errors.
4. Completion and replay.
5. Basic authentication and profile management as a P1 supporting journey.

It does not cover saved discoveries, AI assistance, machine learning, robotics, or full Solar System navigation.

## 3. Primary Journey: Guided Saturn Exploration

### User goal

Understand the basic features of Saturn through a clear interactive experience.

### Success outcome

The user completes the guided sequence, understands the main ideas, and can identify where the scientific information came from.

### Journey overview

```mermaid
flowchart LR
    A[Open MVP] --> B[Understand Saturn journey]
    B --> C[Start journey]
    C --> D[View Saturn 3D]
    D --> E[Use basic controls]
    E --> F[Follow guided facts]
    F --> G[Verify a source]
    G --> H[Complete summary]
    H --> I[Replay or exit]
```

### Detailed steps

| Step | User action | System response | Decision or error | Expected outcome |
|---|---|---|---|---|
| 1 | Opens the product | Shows a short Saturn-focused introduction | User does not understand the subject or scope | User identifies that the MVP explores Saturn |
| 2 | Reads the introduction | Explains the journey, simplified visualization, and expected result | User sees too much text or unclear terminology | User understands what to do next |
| 3 | Starts the journey | Opens the Saturn 3D view and control instructions | 3D view fails to load | User sees a clear loading or recovery state |
| 4 | Reviews the 3D view | Displays Saturn and its rings with visible controls | User cannot identify Saturn or the controls | User recognizes the object and available actions |
| 5 | Rotates the view | Updates the view and provides feedback | Interaction is slow or unresponsive | User sees the object from another angle |
| 6 | Zooms the view | Changes scale within safe limits | User zooms too far or loses orientation | User can reset to the default view |
| 7 | Resets the view | Returns to the default position | Reset fails or feedback is unclear | User returns to a known starting view |
| 8 | Starts guided facts | Presents fact 1 in plain language | User does not understand a term | User can access a definition or simple context |
| 9 | Moves through facts | Presents facts 2-6 in sequence | User wants to go backward or skip ahead | User can navigate within the sequence |
| 10 | Opens a source | Shows the credible source for the current fact | Source is unavailable or unclear | User can identify the source organization and relevant page |
| 11 | Returns to the fact | Keeps the user's place in the sequence | User loses context after opening the source | User resumes from the same fact |
| 12 | Completes the sequence | Shows the learning summary | Summary does not match the facts | User sees 2-3 accurate key ideas |
| 13 | Chooses next action | Offers replay or return to start | User is unsure what to do | User completes or intentionally exits |

### Journey success criteria

- The user can complete the journey without developer assistance.
- The user understands the purpose of the 3D view.
- The user can operate the basic controls.
- The user understands 4-6 guided facts.
- The user can identify a source for a core fact.
- The user reaches the completion summary.

## 4. Supporting Journey: Source Verification

### User goal

Confirm that a scientific fact is supported by a credible source.

### Success outcome

The user identifies the source organization, relevant reference, and any limitation without leaving the journey unexpectedly.

### Detailed steps

| Step | User action | System response | Decision or error | Expected outcome |
|---|---|---|---|---|
| 1 | Reads a guided fact | Displays a source link or source label near the fact | Source label is not visible or unclear | User knows the fact is verifiable |
| 2 | Opens source context | Shows source organization, title, and short relevance note | Source page is unavailable | User sees an honest unavailable-source message |
| 3 | Reviews the source | Opens the source in a safe and understandable way | External page is difficult to read or not accessible | User can return to the journey without losing progress |
| 4 | Returns to the fact | Restores the same journey position | User loses their place | User continues from the same fact |
| 5 | Checks limitations | Displays relevant simplification or data limitation | Limitation is hidden or too technical | User understands how to interpret the claim |

### Source verification success criteria

- A source is visible for every core fact.
- The source context explains why it is relevant.
- The user can return to the same journey step.
- The interface does not imply that a source guarantees absolute certainty.

## 5. Supporting Journey: Replay

### User goal

Repeat the Saturn journey to reinforce understanding or explore the controls again.

### Success outcome

The replay starts from a predictable state and preserves the same learning sequence.

### Detailed steps

| Step | User action | System response | Decision or error | Expected outcome |
|---|---|---|---|---|
| 1 | Selects replay | Confirms or starts a fresh journey | Previous state is not reset | User begins from the default view |
| 2 | Reviews controls again | Shows the default 3D view and controls | Instructions are repetitive or unclear | User can repeat without confusion |
| 3 | Completes the sequence | Returns to the summary | Replay progress is mixed with previous progress | The current attempt has clear state |

## 6. Error and Recovery Paths

### 3D rendering fails

**User experience**

- Show a clear message that the 3D view could not load.
- Explain that the guided facts remain available.
- Offer retry and return actions.
- Do not show a blank screen or misleading success state.

**Success criterion**

The user can continue learning or recover without developer help.

### A source is unavailable

**User experience**

- Identify that the source could not be opened.
- Keep the fact visible and clearly marked as source-reviewed.
- Offer a retry or return action.
- Do not invent a replacement source.

**Success criterion**

The user understands that the source is unavailable and can continue safely.

### A control does not respond

**User experience**

- Provide visible feedback.
- Avoid trapping the user in an active interaction.
- Offer reset and keyboard alternatives.
- Keep the guided facts available.

**Success criterion**

The user can recover to the default view or continue the journey.

### A user loses their place

**User experience**

- Preserve the current fact and view state when possible.
- Provide a clear "continue" or "return to current step" action.
- Avoid silently resetting progress.

**Success criterion**

The user can resume without repeating unrelated steps.

## 7. Supporting Journey: Basic Authentication and Profile

### User goal

Create an account or sign in and maintain basic profile preferences.

### Success outcome

The user can authenticate and update name, email, and preferences without losing their Saturn journey state.

### Detailed steps

| Step | User action | System response | Decision or error | Expected outcome |
|---|---|---|---|---|
| 1 | Selects sign-in or create account | Opens the authentication form | User is already signed in | User sees the profile or sign-out action |
| 2 | Submits credentials | Validates the request | Credentials are invalid or incomplete | User receives a clear recovery message |
| 3 | Completes authentication | Returns to the prior page | Authentication interrupts the journey | The prior Saturn fact and view state are restored |
| 4 | Opens profile | Shows name, email, and preferences | Profile data cannot load | User sees a retry or return action |
| 5 | Updates preferences | Saves approved profile fields | Invalid or unsupported values | User receives clear validation feedback |

### Authentication success criteria

- Authentication does not block the core Saturn journey.
- Basic profile fields are limited to name, email, and preferences.
- Authentication errors are clear and recoverable.
- Returning from authentication preserves journey state.

## 8. Accessibility Considerations

The primary journey must support:

- Keyboard access to all core controls.
- Visible focus indicators.
- Clear text labels and instructions.
- Screen-reader access to meaningful visual information.
- No requirement to hover for essential information.
- Readable contrast and responsive text.
- Alternative text or descriptions for the Saturn visualization.

These considerations are cross-cutting requirements, not separate feature paths.

## 9. Journey Metrics

The journey will be measured using:

| Metric | Measurement point |
|---|---|
| Journey start | User activates the start action |
| 3D control success | User completes rotate, zoom, and reset actions |
| Guided fact completion | User reaches the final fact |
| Source verification | User opens or identifies a source |
| Journey completion | User reaches the completion summary |
| Replay intent | User selects replay |
| Error recovery | User successfully retries or continues after an error |
| Basic learning | User answers 2 of 3 basic questions |
| Engagement | User rates the experience 4/5 or higher |
| Authentication completion | User successfully creates an account or signs in |
| Profile update | User updates approved profile fields successfully |

## 9. Journey Anti-Patterns

The MVP should avoid:

- A landing page with many unrelated product options.
- A 3D view without an explanation of its purpose.
- Controls that depend only on gestures or hover.
- Facts without source context.
- A source link that sends the user away without a return path.
- A completion screen that appears without a meaningful summary.
- Silent failures or blank rendering states.
- Forcing the user to replay unrelated steps after an error.
- Requiring authentication before the core Saturn journey.

---

## Review Checklist

- [x] The primary journey follows one clear user goal.
- [x] Decisions, errors, and recovery paths are documented.
- [x] Source verification is included as a supporting journey.
- [x] Completion and replay are included.
- [x] Accessibility requirements are visible across the journey.
- [x] Metrics align with the approved goals.
- [x] No future feature is introduced into the journey.

**Status:** Approved.
