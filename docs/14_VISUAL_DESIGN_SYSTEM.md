# COSMOS EXPLORER
## Visual Design System

**Project Name:** Cosmos Explorer  
**Document Type:** Visual Design System  
**Phase:** 1.6 — UI/UX Design and Wireframes  
**Task:** 1.6.2  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define a consistent visual language for Cosmos Explorer before creating wireframes or high-fidelity designs.

This document covers:

- Visual direction.
- Color palette.
- Typography.
- Background styles.
- Buttons and cards.
- Navigation.
- Icons.
- Borders and shadows.
- Spacing.
- Motion.

The visual system should support the approved **focused and calm** experience, not overwhelm the user with decorative effects.

## 2. Visual Direction

The MVP uses a **dark cosmic gradient with restrained accents** and **sparse stars**.

### Design intent

- Feel immersive without turning every page into a cinematic scene.
- Use the Saturn visualization as the main visual experience.
- Keep text surfaces readable and stable.
- Use restrained accent colors for actions and scientific context.
- Avoid excessive glow, animated particles, and decorative gradients.

### Visual hierarchy

1. Saturn visualization.
2. Active fact and primary action.
3. Navigation and controls.
4. Sources and limitations.
5. Decorative background.

The background should never compete with the content.

## 3. Color Palette

### Core colors

| Token | Color | Purpose |
|---|---|---|
| `--color-bg-deep` | `#070B14` | Main page background |
| `--color-bg-mid` | `#101827` | Gradient midpoint |
| `--color-bg-elevated` | `#151F31` | Cards and panels |
| `--color-bg-subtle` | `#1B2740` | Secondary surfaces |
| `--color-text-primary` | `#F5F7FA` | Main text |
| `--color-text-secondary` | `#BCC6D6` | Supporting text |
| `--color-text-muted` | `#909DB1` | Less prominent labels |

### Accent colors

| Token | Color | Purpose |
|---|---|---|
| `--color-accent` | `#E7A84B` | Primary action and important highlights |
| `--color-accent-hover` | `#F2BC67` | Hover state |
| `--color-accent-soft` | `#2A241A` | Soft accent background |
| `--color-info` | `#74B8E6` | Source and informational context |
| `--color-success` | `#69C69A` | Successful completion |
| `--color-warning` | `#E0B54D` | Caution and limitations |
| `--color-error` | `#F07C7C` | Error and recovery |

### Color roles

- Amber is used for primary actions and high-value emphasis.
- Blue is used for source and scientific context.
- Green is reserved for successful completion.
- Warning and error colors are not used decoratively.
- Text contrast must meet WCAG 2.1 AA.

### Contrast rules

- Primary text on main backgrounds must meet AA contrast.
- Secondary text must remain readable, not merely decorative.
- Disabled controls may use lower contrast but must remain identifiable.
- Color cannot be the only indicator of active, error, or success states.

## 4. Typography

### Typeface direction

Use:

- A geometric display or heading typeface.
- A system sans-serif for body text and interface controls.

The first implementation should prefer a reliable system stack to avoid unnecessary loading cost. A custom geometric font can be added later if performance and licensing are confirmed.

### Recommended type stack

```text
Display:
"Space Grotesk", "Avenir Next", "Segoe UI", sans-serif

Body and UI:
"Segoe UI", Arial, sans-serif
```

If a custom font is used, it must:

- Have a suitable license.
- Provide local or optimized delivery.
- Include fallback fonts.
- Not delay meaningful content.

### Typography roles

| Role | Size range | Weight | Usage |
|---|---:|---|---|
| Display title | 40-64 px | 600-700 | Home hero and major page titles |
| Page title | 30-40 px | 600-700 | Page headings |
| Section heading | 20-28 px | 600 | Section labels |
| Fact heading | 18-24 px | 600 | Current guided fact |
| Body | 16-18 px | 400-500 | Explanations |
| Supporting text | 14-16 px | 400 | Sources and limitations |
| Label | 12-14 px | 600 | Controls and metadata |

### Typography rules

- Keep line length around 45-75 characters for body text.
- Use a comfortable line height of 1.5-1.7 for body copy.
- Avoid fully justified text.
- Do not use all-caps for long content.
- Use sentence case for buttons and navigation.
- Use font weight and spacing before adding decorative effects.

## 5. Background Styles

### Primary background

Use a restrained dark gradient:

```text
Top: #070B14
Middle: #101827
Bottom: #0A1020
```

The gradient should be subtle and should not create strong banding.

### Starfield

Use sparse stars only:

- Few visually distinct points.
- No continuous animated particle field.
- No bright star bursts behind text.
- No motion that distracts from the Saturn view.

### Surface backgrounds

- Use solid elevated surfaces for facts and source panels.
- Use transparent surfaces only where readability remains strong.
- Avoid glass effects with low contrast or heavy blur.

### Page-specific behavior

| Page | Background |
|---|---|
| Home | Subtle gradient with sparse stars |
| Saturn | Subtle gradient with the 3D scene as the visual focus |
| Sources | Solid elevated surface on the same dark base |
| Source Detail | Solid readable panel on the dark base |
| About | Solid readable sections with minimal decoration |

## 6. Buttons

### Primary button

- Amber background.
- Dark text.
- Clear label.
- Visible hover and focus states.
- Used for one primary action per screen.

### Secondary button

- Transparent or dark surface.
- Light border.
- Light text.
- Used for supporting actions such as "Back" or "View Sources."

### Text button or link

- Blue or light text.
- Underline or clear hover state.
- Used for source links and contextual actions.

### Button states

| State | Behavior |
|---|---|
| Default | Clear fill, border, or text style |
| Hover | Slight brightness or surface change |
| Focus | Visible high-contrast focus ring |
| Active | Slight inward visual response |
| Disabled | Reduced emphasis with readable label |
| Loading | Label or status indicates progress |

Buttons should not rely on color alone to communicate state.

## 7. Cards and Panels

### Fact panel

- Solid elevated background.
- Clear heading and short body.
- Source link near the content.
- Optional limitation note.
- No excessive border or glow.

### Source card

- Simple heading.
- Organization and date metadata.
- One clear source action.
- Consistent spacing.

### Information panel

- Readable text.
- No decorative imagery unless it supports understanding.
- Clear separation from the 3D scene.

### Card rules

- Use cards for grouped information, not as decoration.
- Keep borders subtle.
- Avoid nested cards.
- Keep a consistent corner radius.
- Avoid heavy shadows.

## 8. Navigation Elements

### Header

- Compact height.
- Solid or translucent surface with sufficient contrast.
- Clear active state.
- Readable labels.

### Mobile menu

- Dark elevated surface.
- Clear close action.
- Visible focus state.
- Active destination indicator.

### Links

- Underline or clear visual affordance.
- Distinct hover and focus states.
- External source links include a new-tab indicator.

## 9. Icons

### Icon principles

- Use simple, consistent line icons.
- Pair icons with text for essential actions.
- Avoid decorative icon sets with inconsistent visual weight.
- Use accessible labels for icon-only controls.

### Required icons

- Rotate.
- Zoom in.
- Zoom out.
- Reset.
- Previous.
- Next.
- Source or external link.
- Menu.
- Close.
- Retry.
- Information or limitation.

The icon style should remain consistent across the MVP.

## 10. Borders, Corners, and Shadows

### Border

- Default border: `rgba(255, 255, 255, 0.12)`.
- Strong border: `rgba(255, 255, 255, 0.24)`.
- Focus ring: high-contrast accent or white.

### Corner radius

| Token | Value | Usage |
|---|---:|---|
| `--radius-small` | 6 px | Buttons and small controls |
| `--radius-medium` | 12 px | Cards and panels |
| `--radius-large` | 20 px | Major surfaces where appropriate |

### Shadow

Use soft, low-opacity shadows:

- Cards: subtle lift.
- Modal or menu: stronger but still restrained.
- 3D scene: no decorative shadow unless it supports depth.

Avoid neon glow and large colored shadows.

## 11. Spacing System

Use a consistent 4 px base scale:

| Token | Value |
|---|---:|
| `--space-1` | 4 px |
| `--space-2` | 8 px |
| `--space-3` | 12 px |
| `--space-4` | 16 px |
| `--space-5` | 20 px |
| `--space-6` | 24 px |
| `--space-8` | 32 px |
| `--space-10` | 40 px |
| `--space-12` | 48 px |
| `--space-16` | 64 px |

### Spacing rules

- Use spacing tokens instead of arbitrary values.
- Keep related items close.
- Use larger spacing between distinct sections.
- Preserve readable margins on small screens.
- Avoid excessive whitespace that hides the next action.

## 12. Motion and Transitions

### Motion duration

| Type | Duration |
|---|---:|
| Micro-interaction | 120-180 ms |
| Panel or menu transition | 180-240 ms |
| View or scene transition | 240-400 ms |

### Motion rules

- Use easing for natural movement.
- Support `prefers-reduced-motion`.
- Avoid looping decorative animation in the MVP.
- Use motion to explain a state change.
- Never delay primary content to play an animation.

### Approved motion

- Button hover and focus transitions.
- Fact panel transition.
- Mobile menu open and close.
- 3D reset transition.
- Loading indicator.

### Deferred motion

- Particle animation.
- Parallax backgrounds.
- Large cinematic scene transitions.
- Continuous star movement.

## 13. Responsive Visual Behavior

| Viewport | Visual behavior |
|---|---|
| Mobile | Compact header, single-column facts, controls remain visible |
| Tablet | Balanced 3D and fact layout |
| Desktop | Large 3D stage with readable support panel |
| Large desktop | Constrained content width for comfortable reading |

The 3D stage should adapt to available height and width without cropping essential controls.

## 14. Component Style Tokens

The visual system should be implemented with reusable tokens:

- Color.
- Typography.
- Spacing.
- Radius.
- Border.
- Shadow.
- Motion.
- Focus.
- Interaction state.

Tokens should be documented before component-specific styling begins.

## 15. Visual Anti-Patterns

The MVP should avoid:

- A dark background with low-contrast text.
- Multiple glowing accent colors.
- Animated stars behind long paragraphs.
- Excessive glassmorphism.
- Decorative cards without information purpose.
- Inconsistent icon styles.
- Large gradients in every section.
- High-contrast neon effects that distract from scientific content.

---

## Review Checklist

- [x] The visual direction is dark cosmic with restrained accents.
- [x] The palette supports WCAG 2.1 AA contrast.
- [x] Typography uses geometric display and system sans-serif roles.
- [x] Backgrounds are subtle and not visually overloaded.
- [x] Buttons, cards, navigation, icons, borders, spacing, and motion are defined.
- [x] Responsive behavior is clear.
- [x] Decorative motion is limited in the MVP.
- [x] The system is practical for a student developer.

**Status:** Approved.
