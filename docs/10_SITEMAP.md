# COSMOS EXPLORER
## Sitemap

**Project Name:** Cosmos Explorer  
**Document Type:** Sitemap  
**Phase:** 1.5 — Sitemap and User Journey  
**Task:** 1.5.2  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define every page required for the approved MVP, its route, purpose, relationships, and states.

A **sitemap** is a structured map of pages and their connections. It translates the approved Information Architecture into concrete navigation routes.

## 2. Sitemap Principles

1. The MVP contains routes required by the approved Saturn journey and P1 supporting account features.
2. Home provides a focused entry into the Saturn experience.
3. Saturn remains the primary application page.
4. Source detail is a dedicated page that supports a fact without losing journey context.
5. About explains purpose, method, and limitations.
6. Error and loading states are planned before implementation.
7. Future modules are documented but have no active routes.

## 3. MVP Sitemap

```mermaid
flowchart TD
    ROOT[/] --> SATURN[/saturn]
    ROOT --> SOURCES[/sources]
    ROOT --> ABOUT[/about]
    ROOT --> LOGIN[/login]
    ROOT --> REGISTER[/register]
    ROOT --> PROFILE[/profile]

    SATURN --> FACT1[Guided Fact 1]
    SATURN --> FACT2[Guided Fact 2]
    SATURN --> FACT3[Guided Fact 3]
    SATURN --> FACT4[Guided Fact 4]
    SATURN --> FACT5[Guided Fact 5 Optional]
    SATURN --> FACT6[Guided Fact 6 Optional]
    FACT1 --> SOURCE_DETAIL[/sources/:sourceId]
    FACT2 --> SOURCE_DETAIL
    FACT3 --> SOURCE_DETAIL
    FACT4 --> SOURCE_DETAIL
    FACT5 --> SOURCE_DETAIL
    FACT6 --> SOURCE_DETAIL

    SOURCE_DETAIL --> RETURN[Return to Current Fact]
    SOURCES --> SOURCE_DETAIL
    SATURN --> COMPLETE[Completion Summary]
    COMPLETE --> REPLAY[Replay Journey]
    COMPLETE --> ROOT

    SATURN --> LOADING[Loading State]
    SATURN --> ERROR[3D Error State]
    SOURCE_DETAIL --> SOURCE_ERROR[Source Unavailable]
    LOGIN --> AUTH_ERROR[Authentication Error]
    REGISTER --> AUTH_ERROR
    PROFILE --> PROFILE_ERROR[Profile Error]
    ROOT --> NOT_FOUND[404 Page]
```

## 4. Public Pages

### P-01: Home

**Route:** `/`

**Purpose:** Introduce Cosmos Explorer and start the Saturn-focused MVP journey.

**Required content**

- Short product introduction.
- Saturn journey description.
- Primary "Start Saturn Journey" action.
- A short visualization-simplification note.
- Links to Sources and About.

**Connections**

- To `/saturn`.
- To `/sources`.
- To `/about`.
- To `/login` or `/profile` when applicable.

**Not included**

- Full universe navigation.
- Multiple module cards.
- AI, ML, robotics, or mission promotions.

### P-02: Saturn Experience

**Route:** `/saturn`

**Purpose:** Provide the complete guided Saturn exploration journey.

**Required content**

- Basic 3D Saturn visualization.
- Rotate, zoom, and reset controls.
- Guided fact sequence.
- Source link for every core fact.
- Visualization limitation note.
- Completion summary.
- Replay option.

**Connections**

- Back to `/`.
- To `/sources/:sourceId` from a fact.
- To `/sources` for the full source list.
- To `/about` for methodology and limitations.

**States**

- Initial/loading.
- Interactive.
- Fact navigation.
- Source detail link.
- Completion.
- 3D rendering error.
- Retry/recovery.

### P-03: Sources List

**Route:** `/sources`

**Purpose:** Show only the credible references used by the Saturn MVP.

**Required content**

- Source organization.
- Source title.
- Which Saturn fact or topic each source supports.
- Link to source detail.
- Scientific review method.
- Review date or maintenance status.

**Connections**

- To `/sources/:sourceId`.
- Back to `/saturn`.
- To `/about`.

**Not included**

- A general astronomy database.
- Unrelated external resources.
- AI-generated citations.

### P-04: Source Detail

**Route:** `/sources/:sourceId`

**Purpose:** Explain why a source is relevant and help the user verify a fact.

**Required content**

- Source organization.
- Source title.
- Publication or update date when available.
- Relevant topic or fact.
- Short explanation of source relevance.
- Link to the external source.
- Known limitations or data context.
- Clear return to the current fact.

**Connections**

- Back to the current Saturn fact.
- To `/sources`.
- To `/about`.

**States**

- Source loaded.
- External source unavailable.
- Invalid source identifier.
- Return-path unavailable; fall back to `/saturn`.

### P-05: About

**Route:** `/about`

**Purpose:** Explain the project purpose, educational approach, scientific method, and limitations.

**Required content**

- Cosmos Explorer purpose.
- MVP learning approach.
- Scientific accuracy and source policy.
- Visualization simplification policy.
- Known MVP limitations.
- A clear link back to the Saturn journey.

**Connections**

- To `/saturn`.
- To `/sources`.
- Back to `/`.

**Not included**

- A full future roadmap.
- Marketing for unimplemented features.

## 5. Supporting and System Pages

### P-06: Loading State

**Location:** Within `/saturn`

**Purpose:** Explain that the 3D visualization or content is loading.

**Requirements**

- Preserve the page structure.
- Provide accessible status text.
- Do not show a fake completed state.

### P-07: 3D Error State

**Location:** Within `/saturn`

**Purpose:** Recover from a failed 3D rendering.

**Requirements**

- Explain the failure in plain language.
- Keep guided facts available.
- Offer retry and return actions.
- Do not hide the error behind a blank view.

### P-08: Source Unavailable State

**Location:** Within `/sources/:sourceId`

**Purpose:** Handle unavailable or invalid external source information.

**Requirements**

- State that the source could not be opened.
- Keep source metadata visible where available.
- Offer retry and return actions.
- Do not invent a replacement source.

### P-09: Not Found Page

**Route:** `*`

**Purpose:** Handle unknown URLs without breaking the experience.

**Requirements**

- Explain that the page does not exist.
- Provide a link to `/`.
- Provide a link to `/saturn`.
- Avoid showing technical error details.

### P-10: Empty Source State

**Location:** `/sources`

**Purpose:** Handle a source list that cannot be loaded.

**Requirements**

- Explain that sources are unavailable.
- Offer retry.
- Keep the Saturn journey accessible.

## 6. Authentication Pages

Authentication is a P1 supporting capability and does not block the core Saturn journey.

### P-06: Sign In

**Route:** `/login`

**Purpose:** Authenticate an existing user.

**Connections**

- To `/register`.
- Back to the prior page.
- To `/profile` after successful sign-in.

### P-07: Create Account

**Route:** `/register`

**Purpose:** Create a basic account.

**Connections**

- To `/login`.
- Back to the prior page.
- To `/profile` after successful registration.

### P-08: Profile

**Route:** `/profile`

**Purpose:** Manage name, email, and preferences.

**Connections**

- Back to the prior page.
- To `/saturn`.
- Sign-out action.

Authentication pages must preserve the prior Saturn fact and view state when they are entered from the core journey.

## 7. Dashboard Pages

No dashboard page is included.

The `/profile` page is a small account-management page, not a dashboard. Saved discoveries, learning progress, and analytics dashboards remain excluded.

## 8. Page Relationships

| From | To | User intent |
|---|---|---|
| `/` | `/saturn` | Start the guided Saturn journey |
| `/saturn` | `/sources/:sourceId` | Verify a fact |
| `/sources/:sourceId` | `/saturn` | Return to the same fact |
| `/saturn` | `/sources` | Review all MVP sources |
| `/saturn` | `/about` | Understand method and limitations |
| `/sources` | `/sources/:sourceId` | Inspect source details |
| `/about` | `/saturn` | Begin or resume exploration |
| `/saturn` completion | `/saturn` | Replay the journey |
| `/saturn` completion | `/` | Exit the experience |
| `/saturn` | `/login` or `/register` | Optional account access |
| `/login` or `/register` | Prior page | Resume without losing journey state |
| `/profile` | `/saturn` | Return to the core journey |

## 9. Route Rules

1. Routes should be lowercase and readable.
2. `/saturn` is the main application route.
3. `/sources/:sourceId` uses a stable source identifier.
4. Source detail must preserve the originating fact.
5. Unknown routes lead to the Not Found page.
6. No route should expose a future module.
7. Authentication and profile routes remain supporting P1 routes.

## 10. Future Routes

The following routes are not active in the MVP:

- `/solar-system`
- `/deep-space`
- `/missions`
- `/learn`
- `/data`
- `/assistant`
- `/lab`
- `/robotics`
- `/admin`

These routes must not be added until their modules are approved through the same Stage 1 and Stage 2 process.

## 11. Sitemap Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Source detail becomes a separate learning module | MVP scope expands | Limit it to source metadata and verification context |
| Route structure becomes too deep | Beginner navigation becomes harder | Keep the main routes flat |
| Source return loses journey position | User frustration | Preserve the originating fact and return action |
| Future routes are exposed too early | Users expect incomplete features | Keep future routes unavailable |
| Error states are omitted | Users see blank or confusing screens | Define and test each state |

---

## Review Checklist

- [x] The sitemap follows the approved Saturn-only MVP.
- [x] Public pages include the Saturn core and P1 authentication/profile support.
- [x] Source detail uses a dedicated route.
- [x] Authentication and profile pages are included as P1 supporting routes.
- [x] Dashboard and saved-discovery pages are intentionally excluded.
- [x] Loading, error, empty, and 404 states are included.
- [x] Page relationships and route rules are clear.
- [x] Future routes are explicitly inactive.

**Status:** Approved.
