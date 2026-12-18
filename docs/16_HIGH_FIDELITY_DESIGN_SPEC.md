# COSMOS EXPLORER
## High-Fidelity UI Design Specification

**Project Name:** Cosmos Explorer  
**Document Type:** High-Fidelity UI Design Specification  
**Phase:** 1.6 — UI/UX Design and Wireframes  
**Task:** 1.6.4  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Translate the approved wireframes and visual system into precise, implementation-ready UI specifications.

This document defines:

- Page layouts.
- Component appearance.
- Responsive behavior.
- Interaction states.
- Loading, empty, and error states.
- Hover and focus behavior.
- Accessibility annotations.

It is a **Figma-ready specification**, not a substitute for the final visual review in a design tool.

## 2. Design Constraints

The high-fidelity design must preserve:

- Focused and calm visual posture.
- Dark cosmic gradient with sparse stars.
- Restrained amber and blue accents.
- WCAG 2.1 AA contrast.
- Saturn-first MVP scope.
- Clear source verification behavior.
- Responsive and keyboard-operable interaction.

No future module may appear as a primary UI element.

## 3. Canvas and Layout

### Desktop frame

- Canvas: 1440 x 1024 px.
- Content container: 1248 px maximum.
- Grid: 12 columns.
- Gutter: 24 px.
- Header height: 72 px.
- Main vertical padding: 48-64 px.

### Tablet frame

- Canvas: 768 x 1024 px.
- Content container: 720 px.
- Grid: 8 columns.
- Gutter: 20 px.
- Header height: 72 px.

### Mobile frame

- Canvas: 390 x 844 px.
- Content container: 358 px.
- Grid: 4 columns.
- Gutter: 16 px.
- Header height: 64 px.

### Layout rules

- Use a constrained content width for readability.
- Do not stretch text panels across the full screen.
- Keep the 3D stage and fact panel visually connected.
- Preserve a minimum 16 px page inset on mobile.
- Avoid horizontal scrolling.

## 4. Global Header

### Desktop

- Height: 72 px.
- Background: `#070B14` with 92% opacity.
- Bottom border: 1 px `rgba(255,255,255,0.10)`.
- Brand: 20 px geometric display text.
- Navigation: 15 px system sans-serif.
- Active link: amber underline 2 px.
- Header remains within the 1248 px container.

### Mobile

- Height: 64 px.
- Brand: 18 px.
- Menu control: 44 x 44 px minimum.
- Menu panel: full-width below header.
- Menu background: `#151F31`.
- Menu links: 16 px with 48 px height.

### States

| State | Visual behavior |
|---|---|
| Default | Light text, neutral icon |
| Hover | Text brightens; subtle background |
| Focus | 2 px high-contrast focus ring |
| Active | Amber underline or indicator |
| Menu open | Expanded panel with clear close action |

## 5. Home Page

### Desktop composition

- Header.
- Hero section spanning 8 columns.
- Supporting information in 4 columns.
- Primary action below the introduction.
- Minimal starfield decoration.

### Visual specification

- Eyebrow: 13 px uppercase, letter spacing 0.12 em, color `#74B8E6`.
- Title: 56 px geometric display, 600 weight, line height 1.05.
- Supporting text: 18 px, line height 1.6, color `#BCC6D6`.
- Primary button: 48 px height, amber fill, 12 px radius.
- Limitation note: 14 px, muted text, info icon.
- Journey cards: `#151F31`, 1 px border, 12 px radius.

### Mobile composition

- Header.
- Single-column hero.
- Primary action full-width.
- Supporting cards stacked.
- Footer links.

### Interaction states

| Element | Default | Hover | Focus | Active |
|---|---|---|---|---|
| Primary button | Amber fill | Brighter amber | 2 px focus ring | Slight scale 0.98 |
| Secondary link | Blue text | Underline | Focus ring | Reduced opacity |
| Journey card | Elevated surface | Subtle border change | Not interactive unless linked | None |

### Accessibility annotations

- The page has one H1.
- The primary action has a descriptive label.
- Decorative stars are hidden from assistive technology.
- The limitation note is visible in reading order.

## 6. Saturn Page

### Desktop composition

- 12-column layout.
- 8 columns for 3D stage.
- 4 columns for fact panel.
- Controls below the 3D stage.
- Progress and back navigation above.

### 3D stage

- Minimum height: 620 px.
- Background: subtle gradient surface.
- Border: 1 px `rgba(255,255,255,0.10)`.
- Radius: 20 px.
- Scene has a descriptive accessible label.
- Loading state remains inside the same frame.

### Fact panel

- Width: 4 columns.
- Background: `#151F31`.
- Border: 1 px `rgba(255,255,255,0.12)`.
- Radius: 16 px.
- Padding: 24-28 px.
- Fact title: 24 px, 600 weight.
- Fact body: 16-18 px, line height 1.65.
- Source link: 15 px, blue text.
- Limitation note: 14 px, warning color.

### 3D controls

- Control group height: 48 px.
- Button size: 44-48 px minimum.
- Buttons: dark surface with 1 px border.
- Primary reset control: visible text label.
- Control labels remain visible on mobile.

### Mobile composition

- 3D stage first.
- Controls directly below the stage.
- Fact panel below controls.
- Previous and next actions at the bottom.
- Progress indicator remains visible.

### Interaction states

| Element | Default | Hover | Focus | Active | Disabled |
|---|---|---|---|---|---|
| Rotate | Neutral button | Border brightens | Focus ring | Pressed state | Not used |
| Zoom | Neutral button | Border brightens | Focus ring | Pressed state | At scale limit |
| Reset | Secondary button | Surface brightens | Focus ring | Pressed state | When already reset |
| View Source | Text link | Underline | Focus ring | Pressed opacity | Never disabled |
| Previous Fact | Secondary button | Surface brightens | Focus ring | Pressed state | At first fact |
| Next Fact | Primary button | Brighter amber | Focus ring | Pressed state | At final fact |

### 3D state annotations

- Loading: show a local spinner and accessible status text.
- Interactive: controls respond immediately.
- Error: replace only the scene area, keep facts available.
- Reset: restore the default camera and show a brief status announcement.
- Reduced motion: remove camera transition animation.

## 7. Guided Fact Component

### Structure

1. Fact label.
2. Fact title.
3. Short body.
4. Source link.
5. Limitation or context note.
6. Navigation controls.

### Style

- Fact label: 12 px, 600 weight, blue.
- Fact title: 24 px, 600 weight.
- Body: 17 px, line height 1.65.
- Source link: 15 px, underline on hover.
- Limitation note: 14 px, 1.5 line height.

### Transition

- Duration: 180 ms.
- Fade and subtle vertical movement.
- Respect reduced-motion preference.
- Announce the new fact title to assistive technology.

## 8. Source Link and Source Detail

### Source link

- Blue text.
- External-link icon.
- Visible underline on hover.
- New-tab indication in accessible text.
- Minimum touch target: 44 px height.

### Source detail panel

- Maximum width: 760 px.
- Background: `#151F31`.
- Padding: 32 px desktop, 20 px mobile.
- Radius: 16 px.
- Source title: 28 px.
- Metadata: 14 px muted text.
- Relevance copy: 17 px.
- Limitations: warning-styled panel.
- Primary external-source button: amber.
- Back action: secondary button.

### Source detail states

| State | Visual behavior |
|---|---|
| Loading | Skeleton or status text inside the panel |
| Loaded | Complete source metadata and relevance |
| External unavailable | Clear warning panel and retry |
| Invalid identifier | Message plus return to Sources |
| Returning | Restore exact fact and view state |

## 9. Sources Page

### Desktop composition

- Page title and short description.
- Source cards in a two-column grid.
- Review-method section below.

### Source card

- Height: flexible.
- Padding: 24 px.
- Background: `#151F31`.
- Border: 1 px `rgba(255,255,255,0.12)`.
- Radius: 12 px.
- Source title: 18-20 px.
- Organization/date: 14 px.
- Supported fact: 15 px.
- Action: text link or secondary button.

### Mobile composition

- Single-column source cards.
- Full-width source actions.
- Review-method section below.

### States

- Loaded.
- Loading.
- Empty.
- Error.
- Keyboard focus.

## 10. About Page

### Desktop composition

- Page title.
- Two-column content sections.
- Purpose and learning approach.
- Scientific accuracy and limitations.
- Primary journey action.

### Mobile composition

- Single-column sections.
- Primary journey action at the bottom.

### Visual rules

- Use readable text surfaces.
- Avoid decorative cards for every paragraph.
- Keep limitations visually clear but not alarming.
- Use a restrained info icon and warning style.

## 11. Completion Summary

### Desktop composition

- Centered heading.
- Three key-idea cards.
- Replay as primary action.
- Return Home as secondary.
- Review Sources as text link.

### Mobile composition

- Stacked key ideas.
- Full-width replay action.
- Secondary actions below.

### Visual rules

- Use success accent only for the completion status.
- Do not add confetti or celebration effects.
- Keep summary concise.
- Confirm the journey is complete in text.

## 12. Authentication and Profile Pages

### Authentication page

- Centered panel maximum width: 480 px.
- Page title: 32 px.
- Form fields: 48 px height.
- Primary action: full-width on mobile.
- Validation messages: 14 px, error color.
- Secondary action: clear sign-in/register switch.
- Back action: secondary text link.

### Profile page

- Maximum width: 760 px.
- Profile fields grouped in a readable section.
- Preference controls use native, accessible inputs.
- Save action: primary button.
- Sign-out: secondary or text action.
- Loading and error states remain local to the profile panel.

### Authentication states

| State | Visual behavior |
|---|---|
| Default | Clear form and one primary action |
| Validation error | Inline message and field indication |
| Authentication error | Safe generic message near the form |
| Loading | Disable submit and announce progress |
| Success | Return to the prior page |

### Profile states

| State | Visual behavior |
|---|---|
| Loaded | Approved fields displayed |
| Editing | Clear unsaved-state indication |
| Saving | Disable submit and announce progress |
| Saved | Success status without intrusive notification |
| Error | Clear retry and preserve entered values |

Authentication and profile remain visually secondary to the Saturn journey.

## 13. Loading, Empty, and Error States

### Loading

- Local to the affected component.
- Accessible status text.
- No full-screen blocking animation.
- Preserve existing navigation.

### Empty

- Explain that no sources are available.
- Offer retry.
- Keep the Saturn journey accessible.

### Error

- Use warning or error color as a status indicator.
- Explain the issue.
- Provide one primary recovery action.
- Provide one secondary return action.
- Do not display technical stack errors.

### Error panel structure

1. Error title.
2. Plain-language explanation.
3. Recovery action.
4. Secondary action.
5. Optional support for continuing the journey.

## 14. Focus and Keyboard Specification

### Focus ring

- Width: 2 px.
- Color: `#F5F7FA` with amber offset where appropriate.
- Offset: 2 px.
- Visible against all surfaces.

### Keyboard behavior

- Logical tab order.
- Enter and Space activate buttons.
- Escape closes the mobile menu.
- Arrow keys are not required for basic controls unless documented.
- Source return restores focus to the source link.
- Error recovery receives clear focus after a state change.

## 15. Responsive Behavior

| Component | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header | Full links | Full links | Compact menu |
| Saturn stage | 8-column stage | Full-width stage | Full-width stage |
| Fact panel | 4-column panel | Below stage | Below controls |
| Controls | Inline row | Inline row | Compact wrap |
| Sources | 2-column grid | 2-column grid | 1 column |
| Source detail | Centered 760 px | Full-width panel | Full-width panel |
| About | 2-column sections | 2-column or stacked | 1 column |

### Responsive rules

- Do not crop essential 3D controls.
- Keep text at a readable width.
- Avoid fixed heights that hide content.
- Use vertical scrolling where needed.
- Preserve primary action visibility.

## 16. Motion Specification

| Interaction | Duration | Behavior |
|---|---:|---|
| Button hover | 120 ms | Color or surface change |
| Button press | 120 ms | Minor scale or opacity |
| Fact transition | 180 ms | Fade and 8 px movement |
| Mobile menu | 200 ms | Slide and fade |
| Source panel | 180 ms | Fade |
| 3D reset | 300 ms | Camera transition |
| Loading | Continuous | Simple accessible indicator |

### Reduced motion

When `prefers-reduced-motion` is enabled:

- Remove movement transitions.
- Use instant state changes.
- Keep loading status visible.
- Preserve meaningful visual feedback.

## 17. Figma Handoff Notes

When recreated in Figma:

1. Create a page for Foundations.
2. Create a page for Components.
3. Create desktop and mobile frames for each MVP page.
4. Add component variants for states.
5. Add interaction prototypes only for the core journey.
6. Use named styles for color, typography, spacing, and effects.
7. Annotate source return and state restoration.
8. Document accessibility notes in each frame.

The prototype should demonstrate:

- Home to Saturn.
- 3D controls.
- Fact navigation.
- Source detail and return.
- Completion and replay.
- Loading and error recovery.

---

## Review Checklist

- [x] Desktop, tablet, and mobile layouts are defined.
- [x] Every MVP page has visual specifications.
- [x] Component states include hover, focus, active, disabled, loading, and error where relevant.
- [x] Source detail and exact return behavior are specified.
- [x] Authentication and profile are specified as P1 supporting pages.
- [x] Loading, empty, error, and 404 states are defined.
- [x] WCAG 2.1 AA and keyboard behavior are annotated.
- [x] Motion respects reduced-motion preferences.
- [x] The specification is practical for implementation.

**Status:** Approved.
