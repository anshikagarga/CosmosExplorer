# COSMOS EXPLORER
## Design System and Component Inventory

**Project Name:** Cosmos Explorer  
**Document Type:** Component Inventory  
**Phase:** 1.6 — UI/UX Design and Wireframes  
**Task:** 1.6.5  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Identify reusable UI components and define their purpose, variants, states, behavior, and reusability.

A **component inventory** is a catalog of interface building blocks. It helps ensure that:

- Similar UI behaves consistently.
- The MVP does not duplicate implementation.
- States and accessibility are planned before coding.
- Future components remain clearly separated from MVP work.

## 2. Inventory Scope

The inventory includes:

- Components required by the approved Saturn MVP.
- Shared foundations used across multiple pages.
- Clearly labeled future placeholders that are not implemented in the MVP.

Future components may be documented for planning, but they must not be built unless their product scope is approved.

## 3. Component Naming

Components use clear, product-oriented names:

- `AppHeader`
- `MobileNavigation`
- `PrimaryButton`
- `SecondaryButton`
- `TextLink`
- `FactPanel`
- `SaturnScene`
- `SceneControls`
- `SourceCard`
- `SourceDetailPanel`
- `ProgressIndicator`
- `LoadingState`
- `ErrorPanel`
- `EmptyState`
- `PageFooter`

## 4. Shared Foundation Components

### C-01: AppHeader

**Purpose:** Provide consistent primary navigation and current-page context.

**Variants**

- Desktop header.
- Mobile header.

**States**

- Default.
- Active link.
- Hover.
- Focus.
- Mobile menu open.

**Behavior**

- Links to Home, Saturn, Sources, and About.
- Highlights the current page.
- Uses a compact mobile menu.
- Remains visible without interfering with the 3D scene.

**Reusability**

- Used on every MVP page.

**Accessibility**

- Semantic navigation landmark.
- Visible focus.
- Active page indicated without color alone.

### C-02: MobileNavigation

**Purpose:** Provide compact navigation on small screens.

**Variants**

- Closed.
- Open.

**States**

- Default.
- Open.
- Link hover.
- Link focus.
- Active destination.

**Behavior**

- Opens from a labeled menu button.
- Closes after navigation.
- Closes with Escape.
- Manages focus while open.
- Restores focus to the menu button when closed.

**Reusability**

- Used by `AppHeader`.

**Accessibility**

- Keyboard-operable.
- Focus contained while open.
- Clear close action.
- Accessible menu label.

### C-03: PageContainer

**Purpose:** Keep page content aligned and readable across viewports.

**Variants**

- Standard.
- Narrow.
- Wide.

**States**

- Responsive at desktop, tablet, and mobile widths.

**Behavior**

- Applies maximum width and responsive gutters.
- Prevents horizontal overflow.
- Keeps content centered within the viewport.

**Reusability**

- Used by every MVP page.

**Accessibility**

- Does not alter reading order.

### C-04: PageFooter

**Purpose:** Provide supporting links without distracting from the main journey.

**Variants**

- Compact footer.

**States**

- Default.
- Link hover.
- Link focus.

**Behavior**

- Links to Sources and About.
- Includes a short scientific-limitation note when relevant.

**Reusability**

- Used on Home, Sources, and About.
- May be omitted from the active Saturn journey if it competes with content.

**Accessibility**

- Semantic footer landmark.
- Clear link labels.

## 5. Action Components

### C-05: PrimaryButton

**Purpose:** Represent the main action in a screen or state.

**Variants**

- Standard.
- Full-width mobile.
- Loading.

**States**

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.

**Behavior**

- Executes one clear action.
- Uses the approved action label.
- Shows feedback immediately.

**Reusability**

- Start Saturn Journey.
- Next Fact.
- Replay Journey.
- Open Source.

**Accessibility**

- Native button element.
- Visible focus.
- Loading status announced.
- Disabled state communicated semantically.

### C-06: SecondaryButton

**Purpose:** Provide supporting actions without competing with the primary action.

**Variants**

- Standard.
- Compact.
- Full-width mobile.

**States**

- Default.
- Hover.
- Focus.
- Active.
- Disabled.

**Behavior**

- Returns, resets, or provides a secondary route.

**Reusability**

- Back to Home.
- Reset View.
- Previous Fact.
- Return to Current Fact.
- Retry.

**Accessibility**

- Native button element.
- Clear text label.
- Visible focus.

### C-07: TextLink

**Purpose:** Provide contextual navigation without a button-heavy interface.

**Variants**

- Internal link.
- External source link.
- Back link.

**States**

- Default.
- Hover.
- Focus.
- Active.
- Visited when appropriate.

**Behavior**

- Internal links change the app route.
- External links open in a new tab.
- Back links preserve the relevant state.

**Reusability**

- Source links.
- About and Sources links.
- Breadcrumb links.

**Accessibility**

- Clear destination text.
- New-tab indication.
- Visible focus.

## 6. Saturn Components

### C-08: SaturnScene

**Purpose:** Present a recognizable, simplified 3D Saturn visualization.

**Variants**

- Default view.
- Loading view.
- Error view.

**States**

- Loading.
- Interactive.
- Reset.
- Error.
- Reduced-motion mode.

**Behavior**

- Renders Saturn and its rings.
- Supports view state controlled by `SceneControls`.
- Announces meaningful state changes.
- Keeps facts available when rendering fails.

**Reusability**

- Used only by the Saturn Experience.

**Accessibility**

- Accessible description of the representation.
- Text summary of the visible object.
- No reliance on color or motion for essential meaning.

### C-09: SceneControls

**Purpose:** Allow basic interaction with the Saturn visualization.

**Variants**

- Desktop horizontal group.
- Mobile compact group.

**States**

- Default.
- Hover.
- Focus.
- Active.
- Disabled at scale limit.
- Reset complete.

**Behavior**

- Rotate.
- Zoom in.
- Zoom out.
- Reset.
- Provide immediate feedback.
- Preserve keyboard operation.

**Reusability**

- Used with `SaturnScene`.

**Accessibility**

- Labeled controls.
- Visible focus.
- State announcements.
- No gesture-only operation.

### C-10: FactPanel

**Purpose:** Present one guided fact at a time.

**Variants**

- Standard fact.
- Fact with source.
- Fact with limitation.

**States**

- Default.
- New fact transition.
- Source available.
- Source unavailable.
- Keyboard focus.

**Behavior**

- Shows one main idea.
- Displays source context.
- Displays limitations where relevant.
- Supports previous and next navigation.

**Reusability**

- Used for all 4-6 guided facts.

**Accessibility**

- Clear heading hierarchy.
- New fact announced.
- Source link has a descriptive label.

### C-11: ProgressIndicator

**Purpose:** Show the user's position in the guided fact sequence.

**Variants**

- Text progress.
- Compact progress bar.

**States**

- In progress.
- Complete.

**Behavior**

- Updates when the active fact changes.
- Does not act as a navigation control.

**Reusability**

- Used by the Saturn Experience.

**Accessibility**

- Text equivalent such "Fact 3 of 6".
- Current step announced when changed.

### C-12: JourneyNavigation

**Purpose:** Move between facts and complete the journey.

**Variants**

- Previous/next pair.
- Completion actions.

**States**

- Default.
- Previous disabled at first fact.
- Next disabled or replaced at final fact.
- Focus.
- Active.

**Behavior**

- Preserves the current fact.
- Moves to completion after the final fact.
- Does not reset the 3D view unless requested.

**Reusability**

- Used only by the Saturn journey.

**Accessibility**

- Clear labels.
- Visible disabled state.
- Logical focus order.

## 7. Source Components

### C-13: SourceCard

**Purpose:** Summarize one source used by the MVP.

**Variants**

- Standard source.
- Source with limitation.

**States**

- Default.
- Hover.
- Focus.
- Loading.
- Error.

**Behavior**

- Shows title, organization, date, and relevant fact.
- Links to source detail.
- Does not show unrelated sources.

**Reusability**

- Used by the Sources page.

**Accessibility**

- Complete source title.
- Clear action label.
- No reliance on card click alone.

### C-14: SourceDetailPanel

**Purpose:** Explain source relevance and verification context.

**Variants**

- Source loaded.
- Source unavailable.
- Invalid source.

**States**

- Loading.
- Loaded.
- Error.
- Keyboard focus.

**Behavior**

- Shows source metadata and relevance.
- Opens external source in a new tab.
- Provides exact return to the originating fact or Sources list.

**Reusability**

- Used for `/sources/:sourceId`.

**Accessibility**

- Clear heading hierarchy.
- External-link warning.
- Return action restores focus.

### C-15: SourceBadge

**Purpose:** Show that a fact has a source or review status.

**Variants**

- Source available.
- Source reviewed.
- Source unavailable.

**States**

- Default.
- Informational.
- Warning.

**Behavior**

- Provides a concise status near the fact.
- Does not replace the source link.

**Reusability**

- Used in facts and source cards.

**Accessibility**

- Text label, not color-only meaning.

## 8. Feedback Components

### C-16: LoadingState

**Purpose:** Explain that content or 3D rendering is loading.

**Variants**

- Inline.
- Scene-local.
- Page-local.

**States**

- Loading.
- Complete.
- Failed.

**Behavior**

- Shows accessible status text.
- Does not block unrelated content.
- Provides a timeout or recovery path when appropriate.

**Reusability**

- 3D scene.
- Source detail.
- Sources list.

**Accessibility**

- `aria-live` or equivalent status announcement.
- No flashing animation.

### C-17: ErrorPanel

**Purpose:** Explain a failure and offer recovery.

**Variants**

- 3D error.
- Source error.
- Route error.

**States**

- Default.
- Retry available.
- Retry in progress.
- Recovery complete.

**Behavior**

- Uses plain language.
- Offers one primary recovery action.
- Offers a secondary return action.
- Does not expose technical details.

**Reusability**

- Saturn.
- Source detail.
- Sources list.
- Unknown route.

**Accessibility**

- Error role or live announcement.
- Clear focus after state change.

### C-18: EmptyState

**Purpose:** Explain when expected content is unavailable.

**Variants**

- Empty sources.
- No source for a fact.

**States**

- Default.
- Retry.
- Recovery complete.

**Behavior**

- Explains the issue.
- Offers retry or return.
- Keeps the core journey available.

**Reusability**

- Sources page.
- Source detail where appropriate.

**Accessibility**

- Clear heading and action.

### C-19: NotFoundPage

**Purpose:** Handle unknown routes.

**Variants**

- Standard 404.

**States**

- Default.
- Keyboard focus.

**Behavior**

- Links to Home and Saturn.
- Avoids technical details.

**Reusability**

- Used for unmatched routes.

**Accessibility**

- Clear page title.
- Descriptive links.

## 9. Completion Components

### C-20: CompletionSummary

**Purpose:** Reinforce 2-3 key ideas and conclude the journey.

**Variants**

- Desktop.
- Mobile.

**States**

- Complete.
- Replay selected.

**Behavior**

- Summarizes only presented facts.
- Offers Replay, Return Home, and Review Sources.

**Reusability**

- Used once in the Saturn journey.

**Accessibility**

- Clear completion heading.
- Logical next-action order.

### C-21: KeyIdeaCard

**Purpose:** Present one concise learning takeaway.

**Variants**

- Standard.

**States**

- Default.
- Keyboard focus only when interactive.

**Behavior**

- Contains short text only.
- Does not introduce a new fact.

**Reusability**

- Used inside `CompletionSummary`.

**Accessibility**

- Semantic heading and text.

## 10. Authentication and Profile Components

### C-22: AuthForm

**Purpose:** Support sign-in and account creation.

**Variants**

- Sign-in.
- Create account.

**States**

- Default.
- Validation error.
- Authentication error.
- Loading.
- Success.

**Behavior**

- Uses approved fields only.
- Does not expose passwords.
- Returns to the prior page after success.

**Reusability**

- Used on `/login` and `/register`.

**Accessibility**

- Labeled inputs.
- Inline errors.
- Accessible loading status.

### C-23: ProfileForm

**Purpose:** Manage name, email, and preferences.

**Variants**

- Standard profile.

**States**

- Loaded.
- Editing.
- Saving.
- Saved.
- Validation error.
- Load error.

**Behavior**

- Sends only allowed profile fields.
- Preserves user input on errors.
- Supports sign-out separately.

**Reusability**

- Used on `/profile`.

**Accessibility**

- Clear field labels.
- Visible focus.
- Accessible success and error messages.

### C-24: AuthNavigation

**Purpose:** Provide Sign In or Profile utility navigation.

**Variants**

- Signed out.
- Signed in.

**States**

- Default.
- Hover.
- Focus.
- Active.

**Behavior**

- Shows Sign In when signed out.
- Shows Profile when signed in.
- Remains secondary to primary exploration navigation.

**Reusability**

- Used by desktop and mobile headers.

**Accessibility**

- Clear text label.
- Current-page indication.

## 11. Future Placeholder Components

These components are documented for future planning only:

| Component | Future use | MVP status |
|---|---|---|
| `SearchBar` | Astronomy object search | Not implemented |
| `FilterPanel` | Missions and data filters | Not implemented |
| `ObjectCard` | Solar System and deep-space objects | Not implemented |
| `ObjectDetailPanel` | Detailed object properties | Not implemented |
| `DataChart` | Astronomy dataset visualization | Not implemented |
| `ChatInterface` | AI assistant | Not implemented |
| `ModelResultCard` | ML experiment output | Not implemented |
| `SimulationControls` | Robotics simulation | Not implemented |
| `UserProfileCard` | Profile and discovery journal | Not implemented |
| `AdminTable` | Content management | Not implemented |
| `ModalDialog` | Future contextual workflows | Not implemented |
| `Tooltip` | Optional supplementary detail | Not implemented |

These placeholders should not be added to the MVP component library until their associated feature is approved.

## 12. Component Dependency Map

```mermaid
flowchart TD
    HEADER[AppHeader] --> MOBILE[MobileNavigation]
    PAGE[PageContainer] --> HEADER
    PAGE --> FOOTER[PageFooter]
    SATURN[SaturnScene] --> CONTROLS[SceneControls]
    FACT[FactPanel] --> SOURCE_LINK[TextLink]
    FACT --> PROGRESS[ProgressIndicator]
    FACT --> JOURNEY[JourneyNavigation]
    SOURCE_DETAIL[SourceDetailPanel] --> SOURCE_LINK
    SOURCES[Sources Page] --> SOURCE_CARD[SourceCard]
    SOURCES --> EMPTY[EmptyState]
    SATURN --> LOADING[LoadingState]
    SATURN --> ERROR[ErrorPanel]
    SUMMARY[CompletionSummary] --> KEY[KeyIdeaCard]
    HEADER[AppHeader] --> AUTH_NAV[AuthNavigation]
    AUTH_FORM[AuthForm] --> ERROR[ErrorPanel]
    PROFILE_FORM[ProfileForm] --> ERROR
```

## 13. Component Rules

1. Build only components required by the approved MVP.
2. Use native elements before custom equivalents.
3. Keep components independent from page-specific content.
4. Use one shared behavior for all source links.
5. Keep loading and error states local to the affected component.
6. Define every required interaction state.
7. Do not use a future placeholder as an MVP shortcut.
8. Verify component behavior by keyboard and screen reader.

---

## Review Checklist

- [x] MVP components have purpose, variants, states, behavior, and reuse rules.
- [x] Saturn, source, navigation, and feedback components are included.
- [x] Future components are clearly marked as placeholders.
- [x] Component dependencies are visible.
- [x] Accessibility behavior is defined.
- [x] Authentication and profile components are included as P1 supporting components.
- [x] Components support the approved MVP without unnecessary abstraction.
- [x] The inventory is practical for implementation.

**Status:** Approved.
