# COSMOS EXPLORER
## Navigation Structure

**Project Name:** Cosmos Explorer  
**Document Type:** Navigation Structure  
**Phase:** 1.5 — Sitemap and User Journey  
**Task:** 1.5.4  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define how users move through the approved MVP, how their current location is shown, and how they can return without losing context.

**Navigation** is the system of menus, links, breadcrumbs, controls, and back actions that helps a user understand:

- Where they are.
- Where they can go.
- How to return.
- Which route is active.

## 2. Navigation Principles

1. Keep navigation simple enough for a beginner.
2. Use the same primary destinations on desktop and mobile.
3. Show the current page clearly.
4. Preserve the Saturn journey when users inspect a source.
5. Use clear labels instead of unexplained icons.
6. Keep controls keyboard-accessible and visible.
7. Do not expose future modules in the MVP.
8. Avoid a sidebar unless a large information hierarchy requires one.

## 3. MVP Navigation Map

```mermaid
flowchart LR
    HOME[Home] --> SATURN[Saturn]
    HOME --> SOURCES[Sources]
    HOME --> ABOUT[About]
    SATURN --> SOURCES
    SATURN --> ABOUT
    SOURCES --> SOURCE_DETAIL[Source Detail]
    SOURCE_DETAIL --> SATURN_RETURN[Return to Exact Fact]
    SATURN --> COMPLETE[Completion]
    COMPLETE --> REPLAY[Replay]
    COMPLETE --> HOME
    HOME --> LOGIN[Sign In]
    LOGIN --> PROFILE[Profile]
    PROFILE --> SATURN
```

## 4. Header Navigation

### Desktop header

The header contains:

- Cosmos Explorer brand/home link.
- Home.
- Saturn.
- Sources.
- About.
- Sign In or Profile utility link.
- A clear active-page indicator.

The header should remain visually compact and should not compete with the Saturn visualization.

### Header behavior

| Action | Behavior |
|---|---|
| Select brand | Navigate to `/` |
| Select Home | Navigate to `/` |
| Select Saturn | Navigate to `/saturn` |
| Select Sources | Navigate to `/sources` |
| Select About | Navigate to `/about` |
| Select Sign In | Navigate to `/login` |
| Select Profile | Navigate to `/profile` |
| Active route | Apply visible and accessible active styling |
| Keyboard focus | Show a clear focus indicator |

### Header rules

- The active page must be identifiable without relying on color alone.
- Links must have readable labels.
- The header must remain usable at supported viewport sizes.
- The header must not include unimplemented features.

The header should show:

- **Sign In** when signed out.
- **Profile** when signed in.

Authentication utilities should remain secondary to the primary exploration navigation.

## 5. Mobile Navigation

### Pattern

Use a compact menu that expands from the header.

### Mobile menu contents

- Home.
- Saturn.
- Sources.
- About.
- Sign In or Profile utility link.
- Close action.

### Mobile behavior

| State | Behavior |
|---|---|
| Menu closed | Show a labeled menu control |
| Menu open | Show the four primary destinations |
| Active page | Identify the current destination |
| Select destination | Close the menu and navigate |
| Select Sign In or Profile | Open the appropriate account page |
| Press Escape | Close the menu |
| Move focus | Keep focus inside the open menu until closed |
| Return to page | Restore focus to the menu control |

### Mobile rules

- Do not use bottom navigation for the MVP.
- Do not place the 3D controls inside the menu.
- Do not hide essential Saturn controls behind the menu.
- Keep touch targets large enough for reliable use.

## 6. Sidebar Navigation

A sidebar is not included in the MVP.

**Reason:** The Saturn journey is a short guided sequence, not a large content hierarchy. A sidebar would add visual complexity without improving navigation.

The guided fact sequence will use an inline progress indicator instead of a sidebar.

## 7. Breadcrumbs

Breadcrumbs are used only where they provide clear context.

### Source detail breadcrumb

**Pattern**

`Sources > Source Name > Current Fact`

Or a simpler route:

`Sources > Source Name`

The breadcrumb must include a clear return action to the exact fact.

### Breadcrumb behavior

- Each breadcrumb item is a real link.
- The current page is not a link.
- The breadcrumb remains readable on mobile.
- The return action preserves the current fact and 3D view state.

Breadcrumbs are not needed on Home, Saturn, Sources list, or About because their hierarchy is shallow.

Profile and authentication pages use a simple back action rather than a breadcrumb.

## 8. Saturn Journey Navigation

### In-page navigation

The Saturn page uses:

- Previous fact.
- Next fact.
- Fact progress indicator.
- Source link.
- Replay after completion.
- Return to Home after completion.

### Progress indicator

The progress indicator:

- Shows the current fact number and total facts.
- Does not imply that the facts are a formal course.
- Does not use a sidebar.
- Remains visible during the guided sequence.

### Navigation rules

- The user can move backward and forward within the facts.
- The current fact is clearly identified.
- A source link does not reset the sequence.
- Completion offers clear next actions.

## 9. Source Navigation

### Source link behavior

From `/saturn`:

1. The user selects a source.
2. The app opens `/sources/:sourceId`.
3. The external source is available in a new tab.
4. Returning restores the exact fact and 3D view state.

### Source list behavior

From `/sources`:

1. The user selects a source.
2. The app opens `/sources/:sourceId`.
3. The source detail provides a return to `/sources`.

### Return rules

- A source opened from a fact must return to that fact.
- A source opened from the Sources list must return to the list.
- If the original state is unavailable, return to `/saturn` with a clear message.

## 10. Back-Navigation Behavior

| Starting page | Back behavior |
|---|---|
| `/saturn` | Return to `/` |
| `/sources` | Return to the previous relevant page or `/` |
| `/sources/:sourceId` from a fact | Restore exact fact and view state |
| `/sources/:sourceId` from Sources list | Return to `/sources` |
| `/about` | Return to the previous relevant page or `/` |
| `/login` or `/register` | Return to the prior page or `/` |
| `/profile` | Return to the prior page or `/saturn` |
| Unknown route | Go to Not Found page with links to `/` and `/saturn` |

Browser back behavior should remain consistent with visible navigation. The interface should not create a hidden route that the browser cannot return from.

## 11. Search and Filtering

Search and filtering are not included in the MVP.

**Reason:** The MVP uses only 4-6 guided facts and a short source list. Adding search would not solve a validated user problem and would expand scope.

If search is introduced later:

- It must be scoped to approved content.
- It must provide clear empty and error states.
- It must not replace the guided journey.

## 12. Related Object Navigation

Related object navigation is deferred.

The MVP has only Saturn and directly related facts. It does not provide navigation to other planets, moons, or deep-space objects.

Future object navigation must:

- Use clear object names.
- Explain relationships.
- Preserve the user's current context.
- Avoid an open-ended catalog as the first experience.

## 13. Focus and Keyboard Behavior

### Required behavior

- Every navigation link is keyboard accessible.
- Focus order follows visual order.
- The active page is announced by semantics and visible styling.
- The mobile menu traps focus only while open.
- Escape closes the mobile menu.
- Source detail return restores focus to the source link.
- 3D controls have visible focus states.

### Focus restoration

When a user:

- Closes the mobile menu, restore focus to the menu button.
- Returns from source detail, restore focus to the source link.
- Dismisses an error, restore focus to the relevant recovery control.

## 14. Navigation States

| State | Required behavior |
|---|---|
| Default | Show primary destinations and current page |
| Active | Identify current page without color-only meaning |
| Signed in | Show Profile instead of Sign In |
| Hover | Provide clear visual feedback |
| Focus | Provide a visible keyboard indicator |
| Open mobile menu | Show destinations and manage focus |
| Loading | Keep navigation available where possible |
| Error | Offer a clear retry or return path |
| Empty source list | Keep Home and Saturn navigation available |

## 15. Navigation Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Header competes with the 3D experience | User attention is divided | Keep it compact and visually quiet |
| Mobile menu hides core controls | User cannot complete the journey | Keep 3D controls outside the menu |
| Source return loses context | User frustration | Preserve exact fact and view state |
| Sidebar adds unnecessary complexity | MVP scope and layout expand | Use inline progress instead |
| Search becomes a premature feature | Scope expands | Defer until content volume requires it |

---

## Review Checklist

- [x] Header navigation contains only approved MVP destinations.
- [x] Mobile navigation uses a compact menu.
- [x] No sidebar is included.
- [x] Breadcrumbs are limited to source detail.
- [x] Source return preserves exact journey state.
- [x] Search and filtering are explicitly deferred.
- [x] Keyboard and focus behavior are defined.
- [x] Future object navigation is not active.
- [x] Authentication and profile remain optional supporting navigation.

**Status:** Approved.
