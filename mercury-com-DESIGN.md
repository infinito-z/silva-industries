---
version: alpha
name: Mercury
description: "Everything you do with money. All in one place. Apply in 10 minutes for business banking that transforms how you operate."
sourceUrl: "https://mercury.com"

colors:
  text: "#ededf3"
  accent: "#1e1e2a"
  border: "#ededf3"
  primary: "#171721"
  surface: "#ededf3"
  background: "#171721"
  on-primary: "#ffffff"
  text-muted: "#000000"

typography:
  display:
    fontFamily: "arcadiaDisplay, arcadiaDisplay Fallback"
    fontSize: 59px
    fontWeight: 480
    lineHeight: 1.1
  heading:
    fontFamily: "arcadiaDisplay, arcadiaDisplay Fallback"
    fontSize: 45px
    fontWeight: 480
    lineHeight: 1.1
  body:
    fontFamily: "arcadia, arcadia Fallback"
    fontSize: 16px
    fontWeight: 420
    lineHeight: 1

spacing:
  base: 4px
  scale: [4, 12, 16, 20, 24, 32, 40, 72, 80, 112]

radius:
  lg: 32px
  md: 12px
  sm: 4px
  xl: 40px
  pill: 9999px

motion:
  duration-fast: 150ms
  duration-base: 400ms
  duration-slow: 500ms
  easing: "cubic-bezier(0, 0, 0.2, 1)"
---

## Rationale

Mercury’s measured palette pairs a very dark canvas with a pale, high-contrast text and surface color. That creates a composed, focused foundation for screens about business banking, while allowing important choices and content to stand out without relying on a large range of colors.

The measured display and heading styles use a distinct display family, with a compact line height and substantial scale. Use them to make section hierarchy clear and confident; keep body copy at the measured body size so that practical information remains easy to scan.

The page’s harvested content emphasizes operating a business and discovering useful resources. Build screens around clear navigation, purposeful section introductions, readable panels, and direct actions. Treat those as design recommendations, not as evidence of unmeasured product details.

## 1. Visual Theme & Atmosphere

Use a dark-first visual system: the page background is the deepest neutral, with pale text and carefully contained pale surfaces. Maintain generous gaps between sections and keep each screen’s hierarchy legible before adding decoration. Avoid gradients, extra colors, and dense ornamentation because none are supported by the measured system.

Use the display family for prominent headings and the body family for practical interface text. The result should feel polished and direct, not playful or crowded. Use rounded shapes where they help identify an interactive control or a contained panel, and keep smaller interface details quieter than the main heading and primary action.

## 2. Color System

- **Page background:** `#171721`. Use as the default canvas and for dark-filled interface elements.
- **Text:** `#ededf3`. Use for primary text on the page background. The measured contrast ratio is **15.25:1**, above WCAG AA’s 4.5:1 requirement.
- **Primary action:** `#171721`. Use as the dark fill for a primary action placed on a pale surface; pair it with `#ffffff`. The measured white-on-primary contrast ratio is **17.78:1**.
- **Surface:** `#ededf3`. Use for raised content panels and the light-filled primary button. Do not pair it with `#ededf3` text: that measured combination has **1:1** contrast.
- **Border:** `#ededf3`. Use to define boundaries against the dark page background. A one-pixel pale border is clearly visible there.
- **Accent:** `#1e1e2a`. Reserve for restrained decorative emphasis on a pale surface, not text on the page background.
- **Muted text:** `#000000`. Use only on pale surfaces, never on the page background. Black text on the background measures **1.18:1**, below WCAG AA.

The measured pairing of `#171721` on the page background is **1:1**, so do not use the primary color as text or a distinguishing fill on that same background. On a pale surface, dark text and a dark border make panels readable and defined. Keep each foreground and its supporting surface distinct.

## 3. Typography

Use `arcadiaDisplay, arcadiaDisplay Fallback` for display and heading styles, and `arcadia, arcadia Fallback` for body and control text. Do not introduce other named fonts. The measured display style is 59px, weight 480, with 1.1 line height. Use it for a page-level statement or a similarly dominant introduction, not for routine interface labels.

The measured heading style is 45px, weight 480, with 1.1 line height. Use it for section titles that need to separate major content areas. Body text is 16px, weight 420, with a line height of 1. Use it for navigation, labels, controls, and supporting copy. Keep type hierarchy meaningful: do not make small controls compete with headings, and do not use black muted text on the dark background.

## 4. Components & Patterns

- **Primary button:** Fill `#ededf3`, text `#171721`, border `#171721` at 1px, radius 9999px. Use 12px vertical and 20px horizontal padding. Set text to 16px, weight 420. The dark outline defines the light button against the dark page; the dark label on the pale fill uses the measured color pair with a 17.78:1 contrast ratio.
- **Secondary button:** Fill `#171721`, text `#ffffff`, border `#ededf3` at 1px, radius 9999px. Use 12px vertical and 20px horizontal padding. Set text to 16px, weight 420. The pale outline keeps this dark-filled button visible on the page background; use the measured 17.78:1 white-on-primary pairing.
- **Card or panel:** Fill `#ededf3`, text `#171721`, border `#171721` at 1px, radius 32px. Use 24px padding. Set body copy to 16px, weight 420. The dark border distinguishes the pale panel from its surroundings; use dark text rather than the pale text color on this fill.
- **Input:** Fill `#171721`, text `#ededf3`, border `#ededf3` at 1px, radius 12px. Use 16px vertical and 16px horizontal padding. Set text to 16px, weight 420. The pale outline defines the field, and the measured text-on-background contrast is 15.25:1. Do not use the low-contrast muted black as placeholder text.
- **Navigation:** Fill `#171721`, text `#ededf3`, border `#ededf3` at 1px, radius 12px. Use 12px vertical and 16px horizontal padding. Set text to 16px, weight 420. The border refers to the navigation container’s visible lower edge, not a border around every link. Keep link labels readable against the dark fill.
- **Section header:** Fill `#171721`, text `#ededf3`, border `#ededf3` at 1px, radius 4px. Use 16px padding. Set its title to 45px, weight 480. The border defines the header region against the page canvas; use the display family and measured heading line height of 1.1.

## 5. Spacing & Layout

The measured spacing base is 4px, and the measured scale is 4, 12, 16, 20, 24, 32, 40, 72, 80, and 112px. Use 4px as the underlying increment; use 12px and 16px for compact controls and local gaps, 20px and 24px for component padding, and 32px or 40px to separate related content groups. Reserve 72px, 80px, and 112px for increasingly large breaks between major page sections.

No breakpoint values are measured. Recommendation: keep content fluid and preserve the component spacing above across screen widths; stack adjacent content areas when they no longer fit comfortably rather than inventing breakpoint values. Keep panels aligned to a consistent content edge, and do not compress the large section gaps before reducing unnecessary internal decoration.

## 6. Motion & Interaction

The measured fast duration is 150ms, the base duration is 400ms, and the slow duration is 500ms. Use 150ms for immediate feedback such as button and input state changes, 400ms for ordinary transitions between interface states, and 500ms only for larger, deliberate transitions. Use the measured easing `cubic-bezier(0, 0, 0.2, 1)` for these transitions. Keep motion secondary to the content and ensure controls remain understandable without it.

No motion behavior is specified by the measurements. Recommendation: show a visible focus state on keyboard navigation, and use the same clear component boundaries in resting and focused states. Avoid adding motion that delays activation or obscures a change of screen state.

## Accessibility

Use clear text and control boundaries on the dark canvas. Do not rely on the measured muted black as text there, and do not put pale text on a pale surface. Keep interactive controls visually distinct from their surroundings and make their focus state apparent.

### Contrast Ratios

- `#ededf3` text on `#171721` background: **15.25:1**, passes WCAG AA for normal text at 4.5:1.
- `#000000` muted text on `#171721` background: **1.18:1**, fails WCAG AA at 4.5:1.
- `#ffffff` on `#171721` primary: **17.78:1**, passes WCAG AA at 4.5:1.
- `#171721` primary on `#171721` background: **1:1**, fails WCAG AA at 4.5:1.
- `#ededf3` text on `#ededf3` surface: **1:1**, fails WCAG AA at 4.5:1.

### Minimum Requirements

- Touch target: 44x44px minimum
- Focus indicator: 2px outline, 2px offset

---

AI-written from measured design tokens, page text and signals. Model: openai/gpt-6-luna. Date: 2026-10-05. Review status: unreviewed.
