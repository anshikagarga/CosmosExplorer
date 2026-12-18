# COSMOS EXPLORER
## User Flows

**Project Name:** Cosmos Explorer  
**Document Type:** User Flows  
**Phase:** 1.5 — Sitemap and User Journey  
**Task:** 1.5.3  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the important user journeys for the approved MVP and show how users move through pages, make decisions, encounter errors, and recover.

A **user flow** is the ordered sequence of actions a user takes to achieve a specific goal. It includes:

- Entry point.
- User actions.
- System responses.
- Decisions.
- Errors and recovery.
- Successful outcome.

## 2. Scope

The following flows are in scope:

1. Discover Cosmos Explorer and start the Saturn journey.
2. Explore Saturn with basic 3D controls.
3. Learn through the guided fact sequence.
4. Verify a scientific source.
5. Complete the journey.
6. Replay or exit.
7. Recover from loading, rendering, source, or navigation errors.
8. Create an account, sign in, or update basic profile preferences without blocking the core journey.

The following flows are out of scope:

- Saved discoveries.
- AI assistant.
- Machine learning experiments.
- Robotics simulation.
- Full Solar System or deep-space navigation.

## 3. Flow Principles

1. The main journey should remain focused and linear.
2. The user should always know the next action.
3. Source verification should not discard journey progress.
4. The 3D view should support learning, not replace explanation.
5. Every error should provide a clear recovery action.
6. The user should be able to exit or replay without confusion.
7. Accessibility should work across the same flow, not as a separate experience.

## 4. Flow 1: Discover and Start

### User goal

Understand what Cosmos Explorer offers and start the Saturn journey.

### Entry points

- Direct visit to `/`.
- Link to `/saturn`.
- Return from `/about` or `/sources`.

### Flow diagram

```mermaid
flowchart TD
    A[Open Cosmos Explorer] --> B{On Home page?}
    B -->|Yes| C[Read short product introduction]
    B -->|No| D[Open Home or continue from current page]
    C --> E[Understand Saturn journey]
    E --> F{User wants to start?}
    F -->|Yes| G[Select Start Saturn Journey]
    F -->|No| H[Open About or Sources]
    G --> I[Open /saturn]
    I --> J{3D view loads?}
    J -->|Yes| K[Begin Saturn experience]
    J -->|No| L[Show loading or error recovery]
    H --> M[Return to Home]
    M --> E
```

### Steps

| Step | User action | System response | Success condition |
|---|---|---|---|
| 1 | Opens the product | Displays the Home page | User sees a clear product purpose |
| 2 | Reads the introduction | Explains the Saturn-focused MVP | User understands the subject |
| 3 | Reviews the start action | Displays one primary action | User knows where to begin |
| 4 | Starts the journey | Opens `/saturn` | Saturn experience begins |
| 5 | Waits for loading | Shows an accessible loading state | User understands that content is loading |
| 6 | Views the result | Displays the 3D Saturn view or recovery state | User can continue |

### Failure paths

- **User does not understand the page:** Keep copy short and provide a direct start action.
- **3D content does not load:** Keep guided facts available and offer retry.
- **User selects a supporting page:** Provide a clear return to Home or Saturn.

## 5. Flow 2: Explore Saturn with 3D Controls

### User goal

Inspect Saturn using basic interactive controls.

### Flow diagram

```mermaid
flowchart TD
    A[Open /saturn] --> B[Read 3D purpose and limitations]
    B --> C[View default Saturn scene]
    C --> D{Choose an action}
    D -->|Rotate| E[Update view]
    D -->|Zoom| F[Change view scale]
    D -->|Reset| G[Restore default view]
    E --> H{View remains usable?}
    F --> H
    G --> H
    H -->|Yes| I[Continue exploration]
    H -->|No| J[Show control feedback or reset option]
    J --> G
    I --> K[Continue to guided facts]
```

### Steps

| Step | User action | System response | Success condition |
|---|---|---|---|
| 1 | Opens Saturn | Shows the 3D view and purpose | User understands what they are viewing |
| 2 | Reads controls | Shows rotate, zoom, and reset labels | User knows available actions |
| 3 | Rotates | Updates the camera view | User sees a different angle |
| 4 | Zooms | Changes scale within safe limits | User can inspect detail |
| 5 | Resets | Returns to the default view | User can recover orientation |
| 6 | Continues | Moves to guided facts | The interaction supports learning |

### Failure paths

- **Control does not respond:** Show visible feedback and offer reset.
- **User loses orientation:** Provide a prominent reset action.
- **Keyboard user cannot operate controls:** Use keyboard-operable controls and visible focus.
- **Rendering fails:** Keep the fact sequence available and offer retry.

## 6. Flow 3: Learn Through Guided Facts

### User goal

Understand 4-6 basic facts about Saturn in a clear sequence.

### Flow diagram

```mermaid
flowchart TD
    A[Start guided facts] --> B[Read Fact 1]
    B --> C{Need more context?}
    C -->|Yes| D[Open definition or source context]
    C -->|No| E[Continue]
    D --> E
    E --> F{More facts?}
    F -->|Yes| G[Move to next fact]
    F -->|No| H[Open completion summary]
    G --> B
    H --> I[Review key learning points]
```

### Steps

| Step | User action | System response | Success condition |
|---|---|---|---|
| 1 | Starts facts | Displays one main idea | User is not overwhelmed |
| 2 | Reads a fact | Provides plain-language explanation | User understands the main point |
| 3 | Uses next or previous | Changes the active fact | User remains in sequence |
| 4 | Opens a definition | Shows simple supporting context | User can continue without jargon |
| 5 | Completes the sequence | Shows the summary | User reaches the final outcome |

### Failure paths

- **A term is unclear:** Provide an inline definition.
- **A fact is too long:** Reduce to one main idea.
- **User loses sequence position:** Preserve the current fact.
- **User tries to skip:** Allow navigation but keep progress clear.

## 7. Flow 4: Verify a Scientific Source

### User goal

Confirm that a guided fact is supported by a credible source.

### Flow diagram

```mermaid
flowchart TD
    A[Read guided fact] --> B[Select Source link]
    B --> C[Open /sources/:sourceId]
    C --> D[Review organization, title, date, and relevance]
    D --> E{Open external source?}
    E -->|Yes| F[Open source in a new tab]
    E -->|No| G[Review source context in the app]
    F --> H[Return to Cosmos Explorer]
    G --> H
    H --> I[Restore exact fact and 3D view state]
    I --> J[Continue journey]

    C --> K{Source unavailable?}
    K -->|Yes| L[Show unavailable state]
    L --> M[Retry or return]
    M --> I
```

### Steps

| Step | User action | System response | Success condition |
|---|---|---|---|
| 1 | Selects a source link | Opens `/sources/:sourceId` | Source context is clear |
| 2 | Reviews source metadata | Shows organization, title, date, and relevance | User understands why the source applies |
| 3 | Opens external source | Opens in a new tab | The journey remains open |
| 4 | Returns to Cosmos Explorer | Restores the exact fact and view state | User resumes without losing context |
| 5 | Continues | Moves to the next fact or stays on the current fact | User controls the pace |

### Failure paths

- **Source page is unavailable:** Display a clear unavailable state and retry action.
- **Source identifier is invalid:** Return to `/sources` with a clear message.
- **External source cannot open:** Keep the in-app source context available.
- **Journey state is lost:** Restore the last fact and 3D view state from saved in-memory state.

## 8. Flow 5: Complete and Choose the Next Action

### User goal

Confirm learning and decide whether to replay or exit.

### Flow diagram

```mermaid
flowchart TD
    A[Complete final fact] --> B[Show completion summary]
    B --> C[Review 2-3 key ideas]
    C --> D{Choose next action}
    D -->|Replay| E[Reset journey state]
    D -->|Return Home| F[Open /]
    D -->|Review Sources| G[Open /sources]
    E --> H[Start from default 3D view]
    F --> I[End journey]
    G --> J[Review MVP sources]
```

### Steps

| Step | User action | System response | Success condition |
|---|---|---|---|
| 1 | Completes final fact | Shows completion summary | User sees a clear end state |
| 2 | Reviews key ideas | Reinforces 2-3 main concepts | Learning is summarized |
| 3 | Chooses replay | Resets view and facts predictably | Replay starts from a known state |
| 4 | Chooses Home | Opens `/` | User exits without confusion |
| 5 | Chooses Sources | Opens `/sources` | User can review references |

## 9. Flow 6: Recover from an Error

### User goal

Continue learning or return to a known state after a failure.

### Flow diagram

```mermaid
flowchart TD
    A[User encounters error] --> B{Error type}
    B -->|3D rendering| C[Show 3D error state]
    B -->|Source unavailable| D[Show source unavailable state]
    B -->|Control unresponsive| E[Show control feedback]
    B -->|Unknown route| F[Show 404 page]

    C --> G[Retry, continue facts, or return]
    D --> H[Retry or return to fact]
    E --> I[Reset view or continue facts]
    F --> J[Go Home or Saturn]

    G --> K[Resume journey]
    H --> K
    I --> K
    J --> K
```

### Recovery rules

1. Explain the problem in plain language.
2. Preserve progress whenever possible.
3. Provide one primary recovery action.
4. Keep a secondary exit or return action.
5. Do not expose technical stack details.
6. Do not silently reset the journey.

## 10. Flow 7: Authentication and Profile

### User goal

Create an account, sign in, or update basic profile preferences.

### Success outcome

The user completes account management and returns to the prior page without losing Saturn journey state.

```mermaid
flowchart TD
    A[Select Sign In or Create Account] --> B{User has account?}
    B -->|Yes| C[Open /login]
    B -->|No| D[Open /register]
    C --> E[Submit credentials]
    D --> F[Submit account details]
    E --> G{Authentication succeeds?}
    F --> G
    G -->|Yes| H[Return to prior page]
    G -->|No| I[Show validation or auth error]
    I --> E
    H --> J[Open /profile if requested]
    J --> K[Update name, email, or preferences]
    K --> L[Save and return]
```

Authentication and profile management must remain optional for the core Saturn journey.

## 11. Accessibility Flow Requirements

Every primary flow must support:

- Keyboard-only operation.
- Visible focus states.
- Screen-reader announcements for loading and errors.
- Text descriptions for meaningful 3D information.
- No essential action that depends on hover.
- Clear labels instead of icon-only controls.
- A logical reading and focus order.

## 12. Flow Metrics

| Flow | Metric | Success evidence |
|---|---|---|
| Discover and start | Start action completion | User reaches `/saturn` |
| 3D exploration | Control completion | Rotate, zoom, and reset succeed |
| Guided learning | Fact completion | User reaches the final fact |
| Source verification | Source detail completion | User opens and returns from source detail |
| Completion | Summary completion | User reaches the completion summary |
| Replay | Replay selection | User restarts from a known state |
| Error recovery | Recovery completion | User retries or continues successfully |
| Authentication | Authentication completion | User creates an account or signs in |
| Profile update | Profile update completion | User updates approved profile fields |

## 13. Flow Anti-Patterns

The MVP should avoid:

- Multiple competing calls to action on Home.
- Requiring 3D interaction before reading the purpose.
- Opening a source without a clear return path.
- Resetting the fact sequence after source verification.
- Showing a blank page during loading or failure.
- Using technical error messages.
- Adding future modules to the primary flow.
- Requiring authentication before the core Saturn journey.

---

## Review Checklist

- [x] The flows follow the approved Saturn-first MVP with P1 account support.
- [x] The primary flow has a clear goal and outcome.
- [x] Source verification preserves exact journey state.
- [x] External sources open in a new tab.
- [x] Error and recovery paths are visible.
- [x] Replay and exit actions are clear.
- [x] Accessibility applies across every flow.
- [x] Metrics match the approved success criteria.

**Status:** Approved.
