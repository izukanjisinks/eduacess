---
name: Lumina Academy
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#454654'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#757686'
  outline-variant: '#c5c5d7'
  surface-tint: '#3d4fd3'
  primary: '#2235bd'
  on-primary: '#ffffff'
  primary-container: '#3f51d5'
  on-primary-container: '#d6d9ff'
  inverse-primary: '#bcc2ff'
  secondary: '#595c7e'
  on-secondary: '#ffffff'
  secondary-container: '#d5d7ff'
  on-secondary-container: '#5a5c7f'
  tertiary: '#3f4958'
  on-tertiary: '#ffffff'
  tertiary-container: '#576170'
  on-tertiary-container: '#d2dcee'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bcc2ff'
  on-primary-fixed: '#000b62'
  on-primary-fixed-variant: '#1f33bb'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#c2c3eb'
  on-secondary-fixed: '#161937'
  on-secondary-fixed-variant: '#414465'
  tertiary-fixed: '#d9e3f5'
  tertiary-fixed-dim: '#bdc7d8'
  on-tertiary-fixed: '#121c29'
  on-tertiary-fixed-variant: '#3e4756'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  surface-deep: '#1D203F'
  accent-electric: '#3F51D5'
  soft-wash: '#E3EDFF'
  content-premium: '#F8FAFC'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  max-width: 1280px
---

## Brand & Style

The design system is engineered for a premium educational experience that balances institutional authority with modern technological fluidity. It targets students and administrators who seek a high-performance environment for learning and management. 

The aesthetic is **Corporate Modern with a "Tech-Forward" edge**, leaning into a sophisticated dark-leaning palette paired with spacious, high-contrast layouts. The emotional response should be one of confidence, clarity, and intellectual focus. We avoid unnecessary decorative elements, instead using precise geometry and purposeful color application to signify value, particularly for paid or "Pro" content tiers.

## Colors

The palette is anchored by **Deep Space Blue (#1D203F)** for high-level navigation and text, providing a grounded, academic feel. The **Primary Indigo (#3F51D5)** serves as the "Action" color, used for CTA buttons, progress indicators, and interactive states.

To differentiate premium content, use a combination of the **Soft Wash (#E3EDFF)** as a background fill paired with refined indigo borders. Success states and "Pro" badges should utilize the Primary Indigo at full saturation. Neutral grays are reserved for secondary text and subtle UI borders to maintain a clean, high-contrast environment.

## Typography

This design system uses **Hanken Grotesk** as the primary typeface to evoke a clean, contemporary, and sharp academic feel. Its geometric nature provides excellent legibility at both massive display sizes and small body text. 

For technical metadata, course codes, and administrative labels, **JetBrains Mono** is introduced. This monospaced font adds a layer of precision and "tech" sophistication, reinforcing the platform's professional utility. Headlines should always feature tighter letter-spacing to maintain a "locked-in" editorial look.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. On desktop, content is contained within a 1280px max-width 12-column grid to ensure readability of long-form educational content. On mobile, the system transitions to a single-column layout with 20px side margins.

We utilize an 8px base grid. Larger vertical gaps (64px+) should be used between major content sections to prevent visual clutter, while smaller units (8px, 16px) govern the internal relationships within cards and list items. "White space" is treated as a functional tool to separate "Learning" zones from "Administrative" zones.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines**. Instead of heavy shadows, we use background color steps to indicate elevation. 

- **Level 0 (Base):** White (#FFFFFF) or very light gray.
- **Level 1 (Cards):** White with a 1px border of #E3EDFF.
- **Level 2 (Active/Floating):** White with a subtle, ultra-diffused shadow (0px 8px 24px rgba(29, 32, 63, 0.08)) to indicate interactivity.

This "Flat-Plus" approach maintains a professional, high-end software feel without the visual noise of traditional skeuomorphism.

## Shapes

The shape language is **Soft (0.25rem - 0.75rem)**. This maintains a professional architectural structure while feeling approachable. 

- **Small Components:** (Buttons, Inputs, Tags) use 0.25rem (4px) corner radii.
- **Medium Components:** (Cards, Modals) use 0.5rem (8px) corner radii.
- **Large Components:** (Featured Banners, Containers) use 0.75rem (12px).

Avoid full pills except for high-priority status indicators or small "New" badges.

## Components

### Buttons
Primary buttons use the Primary Indigo (#3F51D5) with white text. Secondary buttons should be an outline style using the Soft Wash (#E3EDFF) or a ghost style with indigo text for lower-priority actions.

### Input Fields
Fields feature a subtle 1px border of #E3EDFF that transitions to Primary Indigo on focus. Labels should use the **label-sm** (JetBrains Mono) style for a technical, organized look.

### Cards
Educational cards (courses, modules) utilize a white background with a thin #E3EDFF border. For "Paid" or "Premium" content, add a subtle top-border accent of 4px in Primary Indigo.

### Chips & Badges
Use the JetBrains Mono font for chips. Status indicators (e.g., "In Progress") should use low-saturation background tints of the status color with high-saturation text to ensure legibility without being distracting.

### Progress Bars
Progress bars are sleek (4px height) using a Primary Indigo fill against a Soft Wash track. This keeps the UI light even when multiple progress indicators are visible on a dashboard.