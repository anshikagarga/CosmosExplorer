# COSMOS EXPLORER
## Wireframes

**Project Name:** Cosmos Explorer  
**Document Type:** Wireframes  
**Phase:** 1.6 — UI/UX Design and Wireframes  
**Task:** 1.6.3  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the structure and behavior of the approved MVP pages before visual styling or high-fidelity design.

A **wireframe** is a low-detail layout that focuses on:

- Page hierarchy.
- Main content.
- Navigation.
- Controls.
- User actions.
- States.
- Responsive behavior.

A wireframe does not decide final colors, imagery, typography style, or polished visual effects.

## 2. Wireframe Format

The wireframes use a **Figma-style structured frame** format:

- Frame name.
- Purpose.
- Desktop layout.
- Mobile layout.
- Sections.
- Components.
- User actions.
- States.
- Notes.

They are implementation-independent and can be recreated in Figma or another design tool.

## 3. Global Frame Rules

### Desktop canvas

- Width: 1440 px.
- Content width: 1200-1280 px.
- Header height: 72-80 px.
- Main content: flexible height.
- Footer: only when it supports the page.

### Mobile canvas

- Width: 390 px.
- Header height: 64-72 px.
- Single-column layout.
- Controls remain visible.
- No horizontal scrolling.

### Shared elements

- Compact header.
- Brand/home link.
- Home, Saturn, Sources, About links.
- Mobile menu control.
- Main content region.
- Accessible focus state.
- Loading and error states where required.

## 4. Frame 01: Home

**Route:** `/`

**Purpose:** Explain the MVP and lead to the Saturn journey.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
|                                                                  |
|                         [Small eyebrow]                          |
|                    "Explore Saturn"                              |
|                                                                  |
|        Short introduction about the guided journey               |
|                                                                  |
|                 [ Start Saturn Journey ]                         |
|                                                                  |
|             "A simplified 3D learning experience"                |
|                                                                  |
|  +----------------------+     +------------------------------+  |
|  | What you will do     |     | What to expect               |  |
|  | - Explore Saturn     |     | - Guided facts               |  |
|  | - Use 3D controls    |     | - Credible sources           |  |
|  +----------------------+     +------------------------------+  |
|                                                                  |
+------------------------------------------------------------------+
| Sources  |  About  |  Scientific limitations                    |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
|                              |
|      [Small eyebrow]         |
|      Explore Saturn          |
|                              |
| Short introduction           |
|                              |
| [ Start Saturn Journey ]     |
|                              |
| Simplified 3D note           |
|                              |
| What you will do             |
| - Explore Saturn             |
| - Use 3D controls            |
|                              |
| What to expect               |
| - Guided facts               |
| - Credible sources           |
|                              |
+------------------------------+
| Sources | About              |
+------------------------------+
```

### Sections

1. Header.
2. Hero introduction.
3. Primary start action.
4. Visualization limitation note.
5. Short journey expectations.
6. Supporting links.

### Primary actions

- Start Saturn Journey.
- Open Sources.
- Open About.

### States

- Default.
- Keyboard focus.
- Mobile menu open.
- Reduced-motion preference.

### Wireframe notes

- Use one primary call to action.
- Do not include future module cards.
- Keep the hero concise.
- Place the simplification note close to the start action.

## 5. Frame 02: Saturn Experience

**Route:** `/saturn`

**Purpose:** Provide the core 3D exploration and guided learning journey.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
| [Back to Home]                                    Fact 1 of 6   |
+------------------------------------------------------------------+
|                                                                  |
| +--------------------------------------+ +---------------------+ |
| |                                      | | Current Fact        | |
| |                                      | |                     | |
| |         3D SATURN VIEW               | | Fact title          | |
| |                                      | |                     | |
| |                                      | | Short explanation   | |
| |                                      | |                     | |
| |  [Rotate] [Zoom +] [Zoom -] [Reset]  | | [View Source]       | |
| |                                      | |                     | |
| +--------------------------------------+ | Limitation note     | |
|                                          +---------------------+ |
|                                          | [Previous] [Next]   | |
|                                                                  |
+------------------------------------------------------------------+
| 3D visualization is simplified; see Sources / About             |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| [Back]             1 of 6   |
+------------------------------+
|                              |
|       3D SATURN VIEW         |
|                              |
| [Rotate] [Zoom] [Reset]      |
|                              |
+------------------------------+
| Current Fact                 |
|                              |
| Fact title                   |
| Short explanation            |
|                              |
| [View Source]                |
|                              |
| Limitation note              |
|                              |
| [Previous]       [Next]      |
+------------------------------+
| Sources | About              |
+------------------------------+
```

### Sections

1. Header.
2. Back navigation and progress.
3. 3D visualization stage.
4. 3D controls.
5. Current fact panel.
6. Source link.
7. Limitation note.
8. Previous/next controls.

### Primary actions

- Rotate.
- Zoom.
- Reset.
- View Source.
- Previous Fact.
- Next Fact.

### States

- Loading.
- Interactive.
- Fact changed.
- 3D error.
- Source unavailable.
- Completion.
- Keyboard focus.

### Wireframe notes

- Keep controls visible outside the mobile menu.
- Use one fact at a time.
- Place the limitation note near the visualization.
- Preserve the current fact and view state when source detail opens.

## 6. Frame 03: Completion Summary

**Route:** `/saturn` completion state

**Purpose:** Reinforce learning and provide clear next actions.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
|                                                                  |
|                    Journey Complete                              |
|                                                                  |
|             "Here are the key ideas you explored"                |
|                                                                  |
|  +------------------+  +------------------+  +------------------+ |
|  | Key idea 1       |  | Key idea 2       |  | Key idea 3       | |
|  +------------------+  +------------------+  +------------------+ |
|                                                                  |
|       [ Replay Journey ]       [ Return Home ]                   |
|                                                                  |
|                   [ Review Sources ]                             |
|                                                                  |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
|                              |
| Journey Complete             |
|                              |
| Key ideas you explored       |
|                              |
| Key idea 1                   |
| Key idea 2                   |
| Key idea 3                   |
|                              |
| [ Replay Journey ]           |
| [ Return Home ]              |
| [ Review Sources ]           |
|                              |
+------------------------------+
```

### States

- Default completion.
- Replay selected.
- Keyboard focus.

### Wireframe notes

- Summarize only 2-3 ideas.
- Use one primary next action.
- Do not present a new learning module.

## 7. Frame 04: Sources List

**Route:** `/sources`

**Purpose:** Show the sources used by the Saturn MVP.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
| Sources                                                          |
| "References used in the Saturn journey"                          |
+------------------------------------------------------------------+
| +--------------------------------------------------------------+ |
| | Source title                          Organization | Date     | |
| | Supports: Fact topic                    [View Source]        | |
| +--------------------------------------------------------------+ |
| +--------------------------------------------------------------+ |
| | Source title                          Organization | Date     | |
| | Supports: Fact topic                    [View Source]        | |
| +--------------------------------------------------------------+ |
|                                                                  |
| Scientific review method                                         |
| Short explanation                                                |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| Sources                      |
| References used in journey   |
+------------------------------+
| Source title                 |
| Organization | Date          |
| Supports: Fact topic         |
| [View Source]                |
+------------------------------+
| Source title                 |
| Organization | Date          |
| Supports: Fact topic         |
| [View Source]                |
+------------------------------+
| Scientific review method     |
+------------------------------+
```

### States

- Source list loaded.
- Empty state.
- Loading.
- Source list error.
- Keyboard focus.

### Wireframe notes

- Show only sources used in the MVP.
- Do not turn this into a general database.
- Keep the source title and relevance visible.

## 8. Frame 05: Source Detail

**Route:** `/sources/:sourceId`

**Purpose:** Explain source relevance and allow verification.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
| Sources > Source Name                                            |
| [ Back to Current Fact ]                                         |
+------------------------------------------------------------------+
| +--------------------------------------------------------------+ |
| | Source title                                                 | |
| | Organization | Date                                         | |
| |                                                              | |
| | Why this source supports the fact                            | |
| |                                                              | |
| | Limitations or data context                                  | |
| |                                                              | |
| | [ Open Source in New Tab ]                                   | |
| +--------------------------------------------------------------+ |
|                                                                  |
| Related fact: "Fact title"                                       |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| Sources > Source Name        |
| [ Back to Current Fact ]     |
+------------------------------+
| Source title                 |
| Organization | Date          |
|                              |
| Why this source supports     |
| the fact                     |
|                              |
| Limitations or context       |
|                              |
| [ Open Source in New Tab ]   |
|                              |
| Related fact                 |
+------------------------------+
```

### States

- Source loaded.
- External source unavailable.
- Invalid source identifier.
- Loading.
- Keyboard focus.

### Wireframe notes

- The back action must restore exact fact and view state.
- External source opens in a new tab.
- Do not imply source certainty beyond the evidence.

## 9. Frame 06: About

**Route:** `/about`

**Purpose:** Explain purpose, scientific method, and limitations.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About               |
+------------------------------------------------------------------+
| About Cosmos Explorer                                            |
+------------------------------------------------------------------+
| +---------------------------+  +-------------------------------+ |
| | Purpose                   |  | Learning approach             | |
| | Short explanation         |  | Short explanation             | |
| +---------------------------+  +-------------------------------+ |
| +---------------------------+  +-------------------------------+ |
| | Scientific accuracy       |  | Visualization limitations     | |
| | Short explanation         |  | Short explanation             | |
| +---------------------------+  +-------------------------------+ |
|                                                                  |
| [ Start Saturn Journey ]                                         |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| About Cosmos Explorer        |
+------------------------------+
| Purpose                      |
| Short explanation            |
+------------------------------+
| Learning approach            |
| Short explanation            |
+------------------------------+
| Scientific accuracy          |
| Short explanation            |
+------------------------------+
| Visualization limitations    |
| Short explanation            |
+------------------------------+
| [ Start Saturn Journey ]     |
+------------------------------+
```

### Wireframe notes

- Keep the page focused on method and limitations.
- Do not use it as a long future roadmap.
- Provide a clear route back to the journey.

## 10. Frame 07: Authentication

**Routes:** `/login`, `/register`

**Purpose:** Provide optional account access without blocking the Saturn journey.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About   Profile     |
+------------------------------------------------------------------+
|                                                                  |
|  +------------------------------------------------------------+  |
|  | Sign In / Create Account                                   |  |
|  |                                                            |  |
|  | Email                                                      |  |
|  | [ Email input ]                                            |  |
|  | Password                                                   |  |
|  | [ Password input ]                                         |  |
|  |                                                            |  |
|  | [ Continue ]                                               |  |
|  |                                                            |  |
|  | [ Switch to Create Account / Sign In ]                     |  |
|  | [ Back to Previous Page ]                                  |  |
|  +------------------------------------------------------------+  |
|                                                                  |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| Sign In / Create Account     |
|                              |
| Email                        |
| [ Email input ]              |
|                              |
| Password                     |
| [ Password input ]           |
|                              |
| [ Continue ]                 |
|                              |
| Switch action                |
| Back to Previous Page        |
+------------------------------+
```

### States

- Default.
- Validation error.
- Authentication error.
- Loading.
- Success and return.
- Keyboard focus.

### Wireframe notes

- Authentication is optional.
- The page must preserve the prior route.
- Password values must not be displayed.
- Error messages remain close to their fields.

## 11. Frame 08: Profile

**Route:** `/profile`

**Purpose:** Manage name, email, and preferences.

### Desktop frame

```text
+------------------------------------------------------------------+
| Brand                 Home  Saturn  Sources  About   Profile     |
+------------------------------------------------------------------+
| Profile                                                          |
+------------------------------------------------------------------+
| +--------------------------------------------------------------+ |
| | Name                                                        | |
| | [ Name input ]                                              | |
| | Email                                                       | |
| | [ Email input ]                                             | |
| | Preferences                                                 | |
| | [ Reduced motion toggle ]                                   | |
| | [ Content detail preference ]                               | |
| |                                                              | |
| | [ Save Changes ]      [ Back to Saturn ]                    | |
| +--------------------------------------------------------------+ |
|                                                                  |
| [ Sign Out ]                                                     |
+------------------------------------------------------------------+
```

### Mobile frame

```text
+------------------------------+
| Brand                  Menu  |
+------------------------------+
| Profile                      |
|                              |
| Name                         |
| [ Name input ]               |
|                              |
| Email                        |
| [ Email input ]              |
|                              |
| Preferences                  |
| [ Reduced motion toggle ]    |
| [ Content detail ]           |
|                              |
| [ Save Changes ]             |
| [ Back to Saturn ]           |
| [ Sign Out ]                 |
+------------------------------+
```

### States

- Loaded.
- Editing.
- Validation error.
- Saving.
- Save success.
- Load error.
- Signed out.

### Wireframe notes

- No saved discoveries or learning progress appear.
- The profile page is a supporting P1 capability.
- Returning from profile preserves the prior journey state when applicable.

## 12. State Frames

### Loading state

```text
+--------------------------------------+
| 3D Saturn view                       |
|                                      |
|        Loading Saturn...             |
|        [Accessible status text]      |
|                                      |
| Guided facts remain available        |
+--------------------------------------+
```

### 3D error state

```text
+--------------------------------------+
| Saturn view unavailable              |
|                                      |
| The 3D view could not load.          |
| You can continue with guided facts.  |
|                                      |
| [ Retry ]   [ Continue with Facts ] |
+--------------------------------------+
```

### Source unavailable state

```text
+--------------------------------------+
| Source unavailable                   |
|                                      |
| This source could not be opened.     |
| The fact remains source-reviewed.    |
|                                      |
| [ Retry ]   [ Back to Current Fact ]|
+--------------------------------------+
```

### Empty source state

```text
+--------------------------------------+
| No sources available                 |
|                                      |
| Sources could not be loaded.         |
|                                      |
| [ Retry ]   [ Return to Saturn ]    |
+--------------------------------------+
```

### 404 state

```text
+--------------------------------------+
| Page not found                       |
|                                      |
| This page does not exist.            |
|                                      |
| [ Go Home ]   [ Open Saturn ]        |
+--------------------------------------+
```

## 13. Responsive Behavior

| Component | Desktop | Mobile |
|---|---|---|
| Header | Full links | Compact menu |
| Saturn stage | Large left area | Full-width stage |
| Fact panel | Right-side panel | Below the 3D stage |
| Controls | Inline below 3D scene | Compact row below scene |
| Sources | Multi-column list | Stacked cards |
| Source detail | Wide readable panel | Single-column panel |
| About | Two-column sections | Stacked sections |

## 14. Content Priority on Small Screens

Mobile content should appear in this order:

1. Header and current location.
2. Saturn visualization.
3. Core 3D controls.
4. Current fact.
5. Source link and limitation.
6. Previous/next actions.
7. Supporting navigation.

## 15. Wireframe Review Rules

The wireframes are approved only when:

- Every element supports a validated MVP requirement.
- No future feature appears as a primary control.
- The 3D view and fact panel remain understandable.
- Source return behavior is visible.
- Loading and error states have recovery actions.
- Desktop and mobile layouts preserve the same user goal.
- Accessibility is possible without a separate design.

---

## Review Checklist

- [x] Wireframes cover all approved MVP pages.
- [x] Desktop and mobile frames are included.
- [x] Loading, error, empty, and 404 states are included.
- [x] The Saturn 3D view and guided facts remain the primary experience.
- [x] Source detail includes an exact return action.
- [x] No future module appears in the wireframes.
- [x] Authentication and profile are included only as P1 supporting pages.
- [x] Layouts support accessibility and responsive behavior.

**Status:** Approved.
