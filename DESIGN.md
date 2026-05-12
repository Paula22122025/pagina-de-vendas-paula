---
name: Premium Tech-Health System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#d7ffc5'
  on-secondary: '#053900'
  secondary-container: '#2ff801'
  on-secondary-container: '#0f6d00'
  tertiary: '#f8f5f6'
  on-tertiary: '#303031'
  tertiary-container: '#dcd9da'
  on-tertiary-container: '#5f5e5f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#79ff5b'
  secondary-fixed-dim: '#2ae500'
  on-secondary-fixed: '#022100'
  on-secondary-fixed-variant: '#095300'
  tertiary-fixed: '#e5e2e3'
  tertiary-fixed-dim: '#c8c6c7'
  on-tertiary-fixed: '#1b1b1c'
  on-tertiary-fixed-variant: '#474647'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  metric-xl:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 64px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered for the high-performance intersection of productivity and wellness. It targets professionals who demand data precision and aesthetic sophistication. The visual narrative balances "high-intensity energy" with "premium calm."

This design system utilizes a **Glassmorphic-Modern** hybrid style. It leverages deep obsidian surfaces, ultra-refined translucent layers, and high-energy neon accents to create a sense of depth and technical superiority. The interface feels like a sophisticated digital cockpit—responsive, high-contrast, and impeccably organized.

**Key Principles:**
- **Technological Precision:** Every pixel and line weight is intentional, mirroring the engineering of a premium smartwatch.
- **Dynamic Vitality:** Accent colors are used sparingly but vibrantly to highlight health data and connectivity status.
- **Expansive Space:** Significant whitespace is maintained to ensure the product photography and critical health metrics remain the focal point.

## Colors

The palette is rooted in a "True Black" foundation to maximize the contrast of OLED displays and emphasize the premium nature of the hardware.

- **Primary (Electric Blue):** Used for connectivity features, system primary actions, and synchronization states.
- **Secondary (Neon Green):** Reserved exclusively for health metrics, active workout states, and positive progress tracking.
- **Surface Palette:** A range of Slate Grays (`#1A1A1B` to `#2D2D2E`) are used for container backgrounds and glassmorphic strokes.
- **Neutral:** A deep `#0A0A0A` serves as the canvas, ensuring that the "glass" elements pop with depth.

## Typography

This design system uses a dual-font strategy to balance impact with readability.

**Montserrat** is used for headlines and data metrics. Its geometric structure feels architectural and bold, perfect for high-impact sales messaging and numeric health data.

**Inter** is utilized for all body text, UI labels, and technical specifications. It provides exceptional legibility at small sizes, ensuring that detailed health reports and settings are easily scannable.

**Type Hierarchy:**
- Large Display headers should utilize tight letter-spacing for a modern, aggressive look.
- Data metrics (like heart rate or steps) use the `metric-xl` style to create "hero moments" for user stats.
- Labels are consistently uppercase with increased tracking to provide a technical, "instrument panel" feel.

## Layout & Spacing

This design system follows a **12-column fixed grid** for desktop and a **4-column fluid grid** for mobile. The layout is defined by generous vertical "breathing room" to maintain the premium feel.

- **Rhythm:** Use an 8px base unit for all internal component spacing.
- **Sectioning:** Large gaps (`section-gap`) between feature blocks prevent the user from feeling overwhelmed by technical data.
- **Centering:** Product hero shots should be centered or offset with significant negative space to emphasize the hardware's silhouette.

## Elevation & Depth

Depth is conveyed through **Glassmorphism** rather than traditional drop shadows. This creates a high-tech, futuristic aesthetic.

1.  **The Base:** The lowest level is the deep `#0A0A0A` background.
2.  **The Glass Layer:** Cards and containers use a semi-transparent fill (`rgba(45, 45, 46, 0.6)`) with a `backdrop-filter: blur(20px)`.
3.  **The Edge:** To define shape without heavy borders, a 1px solid stroke is applied to the top and left edges of cards, using a low-opacity white (`rgba(255, 255, 255, 0.1)`) to simulate light catching the edge of glass.
4.  **The Glow:** Active states or critical metrics may utilize a soft, colored outer glow (using the Primary or Secondary accent) to simulate an emissive display.

## Shapes

The shape language is "Squircle-inspired," moving away from sharp industrial corners toward more organic, premium radii that mirror the smartwatch chassis.

- **Primary Containers:** 1rem (`rounded-lg`) for main cards and glass panels.
- **Small Elements:** 0.5rem for buttons and input fields.
- **Circular Elements:** Full pill shapes are reserved exclusively for "Status Chips" and circular fitness progress rings to mimic the watch face.

## Components

### Buttons
- **Primary:** Solid Electric Blue with Black text. Bold weight. Slight outer glow on hover.
- **Secondary/Ghost:** Glass background with 1px white border. White text.

### Cards
- Always glassmorphic. Background blur is mandatory. 
- Use "Thin Line" icons (1.5px stroke) in the top right corner for feature categorization.

### Health Chips
- Small, pill-shaped indicators with a dark gray background and a 2px left-border of Neon Green. Used for identifying "Heart Rate," "Sleep," or "Oxygen" tags.

### Progress Rings
- Thin-stroke circular indicators. The background track is deep gray, while the progress track uses the accent color with a rounded cap.

### Input Fields
- Dark, recessed fill with a 1px bottom border that glows Primary Blue when focused. Labels should always be in the `label-caps` typography style.

### Thin Line Icons
- Use 24px bounding boxes with 1.5px stroke weight. Icons should never be filled; they must remain airy and minimalist to match the typography.