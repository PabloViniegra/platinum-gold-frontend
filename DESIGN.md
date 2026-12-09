---
version: alpha
name: Platinum Gold
description: An API field guide found in Isaac's basement. Dark room chrome, aged paper reading surfaces, Upheaval display type, and Source Sans 3 technical copy.
colors:
  surface: "oklch(0.145 0.025 52)"
  surface-raised: "oklch(0.205 0.03 52)"
  on-surface: "oklch(0.93 0.025 78)"
  on-surface-muted: "oklch(0.75 0.035 72)"
  border: "oklch(0.34 0.045 55)"
  primary: "oklch(0.83 0.12 82)"
  primary-hover: "oklch(0.91 0.105 88)"
  on-primary: "oklch(0.16 0.035 50)"
  tertiary: "oklch(0.68 0.15 30)"
  paper: "oklch(0.86 0.055 82)"
  paper-raised: "oklch(0.91 0.045 88)"
  paper-border: "oklch(0.55 0.075 67)"
  ink: "oklch(0.22 0.045 52)"
  ink-muted: "oklch(0.4 0.045 55)"
  error: "oklch(0.65 0.17 28)"
  on-error: "oklch(0.98 0.01 28)"
  quality-0: "oklch(0.58 0.01 70)"
  quality-1: "oklch(0.9 0.01 80)"
  quality-2: "oklch(0.84 0.14 95)"
  quality-3: "oklch(0.8 0.14 80)"
  quality-4: "oklch(0.72 0.16 55)"
typography:
  title:
    fontFamily: Source Sans 3
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  display:
    fontFamily: Upheaval
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Source Sans 3
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Source Sans 3
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Source Sans 3
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.06em
  code:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 2px
  md: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 12px
    typography: "{typography.body-md}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 12px
    typography: "{typography.body-md}"
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 12px
    typography: "{typography.body-md}"
  code-block:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
    typography: "{typography.code}"
---

# Design

<!-- impeccable:design-map -->
Name: Platinum Gold
Colors: surface oklch(0.145 0.025 52), surface-raised oklch(0.205 0.03 52), on-surface oklch(0.93 0.025 78), on-surface-muted oklch(0.75 0.035 72), border oklch(0.34 0.045 55), primary oklch(0.83 0.12 82), primary-hover oklch(0.91 0.105 88) (+14 more in the frontmatter)
Fonts: Source Sans 3 (title, headline-lg, headline-md, body-lg, body-md, body-sm, label-md); Upheaval (display); ui-monospace (code)
Spacing: xs 4px, sm 8px, md 16px, lg 24px, xl 32px, xxl 48px, gutter 24px, margin 32px
Radius: none 0px, sm 2px, md 4px
Don't:
- Don't set Upheaval below 32px or on body copy.
- Don't load a third webfont.
- Don't use blood red except for errors and destructive actions.
- Don't use quality colors as small text.
- Don't add a decorative HUD, fake health counters, or game controls that imply unavailable functionality.
- Don't mix pill radii with the 2px/4px scale.
Do:
- Do keep tear blue on interactive elements only.
- Do convert Upheaval to woff2 before shipping.
- Do let `tboi-wall.webp` establish the world on `/` and appear as a heavily obscured environmental layer on guide routes.
- Do use paper grain, room seams, hard shadows, and map geometry when they clarify hierarchy.
- Do meet WCAG AA on every text pair against its actual background.
Map: public/fonts/upheavtt.ttf
Full: .impeccable/design-full.md (read a section when you need its detail)
