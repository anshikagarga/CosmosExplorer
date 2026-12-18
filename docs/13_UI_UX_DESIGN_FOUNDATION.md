# COSMOS EXPLORER
## UI/UX Design Foundation

**Project Name:** Cosmos Explorer  
**Document Type:** UI/UX Design Foundation  
**Phase:** 1.6 — UI/UX Design and Wireframes  
**Task:** 1.6.1  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the principles that will guide every Cosmos Explorer interface decision before visual styling or wireframes are created.

This document establishes:

- The difference between UI and UX.
- The MVP's usability principles.
- Accessibility expectations.
- Responsive behavior.
- Feedback and consistency rules.
- The foundation for a design system.

## 2. UI versus UX

### UI: User Interface

**UI** is what the user sees and interacts with:

- Buttons.
- Text.
- Colors.
- Typography.
- Cards.
- Menus.
- 3D controls.
- Loading indicators.

For Cosmos Explorer, UI includes the Saturn control buttons, fact panels, source links, and navigation.

### UX: User Experience

**UX** is how the user feels and succeeds while using the product:

- Can they understand the page?
- Can they find the next action?
- Can they learn from the facts?
- Can they recover from errors?
- Can they verify a source without losing their place?

For Cosmos Explorer, UX includes the complete journey from opening Home to completing the Saturn experience.

**Important:** A visually attractive UI cannot compensate for a confusing UX.

## 3. Design Posture

Cosmos Explorer's MVP should feel:

- **Focused:** One primary journey and one clear action.
- **Calm:** Immersion without visual overload.
- **Scientific:** Trustworthy and precise without feeling academic.
- **Beginner-friendly:** Plain language and visible guidance.
- **Modern:** Clean layout, purposeful motion, and readable typography.
- **Accessible:** Usable by keyboard and assistive technology.

The 3D Saturn view can create immersion, but the interface around it should stay quiet and readable.

## 4. Core UX Principles

### 4.1 One primary goal per screen

Each screen should answer one main question:

- Home: "What will I explore?"
- Saturn: "What am I viewing, and what can I do?"
- Fact: "What should I understand?"
- Source: "Where does this information come from?"
- About: "How does the project handle science and limitations?"

### 4.2 Progressive disclosure

Show the simplest useful information first.

Examples:

- A short fact before advanced detail.
- A source link near the fact before a full source page.
- A limitation note near the visualization before a detailed methodology page.

### 4.3 Clear hierarchy

The user should identify:

1. Page purpose.
2. Main content.
3. Primary action.
4. Supporting information.
5. Secondary actions.

### 4.4 Guided, not restrictive

The user should be able to:

- Move forward and backward through facts.
- Inspect the 3D view at their own pace.
- Open source details.
- Return to the exact fact and view state.

The interface guides learning without trapping the user.

### 4.5 Scientific trust

Trust is created by:

- Visible source links.
- Clear simplification notices.
- Precise language.
- No unsupported certainty.
- Consistent terminology.
- Honest loading and error states.

### 4.6 Product honesty

The interface should clearly distinguish:

- A real scientific fact.
- A visual representation.
- A simplification.
- An external source.
- An MVP limitation.

## 5. Visual Hierarchy

**Visual hierarchy** is the arrangement of elements so users know what is most important.

### Hierarchy rules

1. One primary heading per page.
2. One primary action per screen or state.
3. 3D visualization receives visual prominence without hiding controls.
4. Facts use a clear title, short body, and source link.
5. Supporting information uses lower visual weight.
6. Error and loading messages are prominent but calm.

### Content priority

| Priority | Content |
|---|---|
| 1 | Current task and main action |
| 2 | Saturn visualization or active fact |
| 3 | Controls and navigation |
| 4 | Source context and limitations |
| 5 | Supporting project information |

## 6. Consistency

Consistency reduces learning effort.

### Consistency rules

- Use the same labels for the same actions.
- Use the same control position across Saturn states.
- Use the same source-link pattern for every fact.
- Use the same loading and error patterns.
- Use the same back behavior across routes.
- Use the same spacing scale and component shapes.

### Approved labels

| Action | Label |
|---|---|
| Begin | Start Saturn Journey |
| Rotate view | Rotate |
| Change scale | Zoom |
| Restore view | Reset View |
| Previous content | Previous Fact |
| Next content | Next Fact |
| Verify content | View Source |
| Return | Back to Current Fact |
| Repeat | Replay Journey |

Avoid synonyms such as "Explore," "Continue," or "Go" for the same action unless the context requires it.

## 7. Accessibility Foundation

The MVP will target **WCAG 2.1 AA**.

### 7.1 Perceivable

- Text has sufficient contrast.
- Meaningful visual content has a text equivalent.
- The 3D visualization has a descriptive summary.
- Status changes are announced to assistive technology.
- Information does not depend on color alone.

### 7.2 Operable

- Every core action is keyboard-operable.
- Focus order follows the visual reading order.
- Focus indicators are visible.
- Users can pause or avoid motion that causes discomfort.
- The mobile menu supports Escape and focus restoration.
- No essential action depends on hover.

### 7.3 Understandable

- Labels and instructions are clear.
- Errors explain what happened and how to recover.
- Navigation remains consistent.
- Scientific terms receive plain-language explanations.

### 7.4 Robust

- Use semantic HTML.
- Use standard controls before custom controls.
- Ensure interactive components work with assistive technology.
- Preserve accessibility when states change.

### Accessibility acceptance rule

No critical keyboard, screen-reader, contrast, or focus blocker may remain in the MVP.

## 8. Responsive Design

The interface should support:

- Small mobile screens.
- Large mobile screens.
- Tablets.
- Desktop displays.
- High-density desktop displays.

### Layout rules

| Viewport | Layout behavior |
|---|---|
| Mobile | Single-column content, compact header menu, controls remain visible |
| Tablet | Two-part layout when useful, with readable text and stable controls |
| Desktop | Wide 3D area with supporting facts and clear side context |
| Large desktop | Content remains constrained for readability rather than stretching endlessly |

### Responsive priorities

1. Core journey remains usable.
2. 3D controls remain visible.
3. Facts remain readable.
4. Source return remains available.
5. Navigation remains accessible.

The experience should not require horizontal scrolling.

## 9. User Feedback

**User feedback** is the visible or audible response that confirms what happened.

### Feedback types

| Situation | Feedback |
|---|---|
| Button selected | Visible pressed or active state |
| View rotated | Visual change and optional status text |
| View zoomed | Visual change and clear scale position |
| View reset | Return animation and confirmation |
| Fact changed | New fact title and progress update |
| Source opened | Clear destination and new-tab indication |
| Loading | Accessible progress or loading message |
| Error | Plain-language explanation and recovery action |
| Completion | Clear summary and next actions |

### Feedback rules

- Feedback should be immediate.
- Loading feedback should not pretend that work is complete.
- Errors should explain recovery, not only failure.
- Motion should support orientation and not obscure content.

## 10. Design System Foundation

A **design system** is a shared set of reusable decisions, components, and rules.

The MVP design system will include:

- Color roles.
- Typography roles.
- Spacing scale.
- Button variants.
- Link styles.
- Fact panel.
- 3D controls.
- Source link.
- Loading indicator.
- Error panel.
- Navigation states.
- Focus states.

The design system should be implemented only as needed. It should not create unnecessary abstraction before components exist.

## 11. Usability Principles

### 11.1 Learnability

A first-time user should understand:

- The purpose of the page.
- How to start.
- How to control the 3D view.
- How to move through facts.
- How to verify information.

### 11.2 Efficiency

The user should complete the core journey without unnecessary navigation or repeated instructions.

### 11.3 Memorability

Labels, placement, and interactions should remain consistent across the journey.

### 11.4 Error prevention

- Keep destructive actions out of the MVP.
- Make reset easy.
- Prevent controls from trapping the user.
- Preserve journey state when opening sources.

### 11.5 Error recovery

- Provide retry.
- Preserve progress.
- Explain the next action.
- Avoid technical details.

### 11.6 Satisfaction

The experience should feel engaging, calm, and purposeful rather than noisy or overly decorative.

## 12. Interaction States

Every reusable component should define:

- Default.
- Hover.
- Focus.
- Active or pressed.
- Disabled.
- Loading.
- Error.
- Completed.

Not every component needs every state, but states must be intentional rather than accidental.

## 13. Motion Principles

Motion should:

- Explain a change.
- Preserve orientation.
- Support focus.
- Remain subtle.
- Respect reduced-motion preferences.

Motion should not:

- Delay essential content.
- Make controls harder to use.
- Add visual noise.
- Replace clear text.

## 14. MVP UX Decision Summary

| Decision | Rule |
|---|---|
| Design posture | Focused and calm |
| Accessibility | WCAG 2.1 AA |
| Primary journey | One guided Saturn path |
| Visual hierarchy | 3D and active fact first; support content second |
| Navigation | Simple header and compact mobile menu |
| Source behavior | Dedicated detail page with exact return |
| Feedback | Immediate, clear, and accessible |
| Motion | Subtle and reduced-motion aware |
| Future modules | Not visible in the MVP interface |

---

## Review Checklist

- [x] UI and UX are clearly distinguished.
- [x] The design posture is focused and calm.
- [x] WCAG 2.1 AA is the accessibility baseline.
- [x] Visual hierarchy and consistency rules are clear.
- [x] Responsive behavior is defined for supported viewports.
- [x] User feedback and error recovery are covered.
- [x] Design-system foundations are limited to actual MVP needs.
- [x] Principles support the approved Saturn journey.

**Status:** Approved.
