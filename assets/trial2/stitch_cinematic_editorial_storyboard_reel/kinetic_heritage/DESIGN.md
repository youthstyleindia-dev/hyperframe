---
name: Kinetic Heritage
colors:
  surface: '#fcf9f2'
  surface-dim: '#dcdad3'
  surface-bright: '#fcf9f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ec'
  surface-container: '#f1eee7'
  surface-container-high: '#ebe8e1'
  surface-container-highest: '#e5e2db'
  on-surface: '#1c1c18'
  on-surface-variant: '#444748'
  inverse-surface: '#31312c'
  inverse-on-surface: '#f3f0e9'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#0a0a0a'
  on-primary: '#ffffff'
  primary-container: '#212121'
  on-primary-container: '#898888'
  inverse-primary: '#c8c6c5'
  secondary: '#705c2d'
  on-secondary: '#ffffff'
  secondary-container: '#f9dca2'
  on-secondary-container: '#756031'
  tertiary: '#11002d'
  on-tertiary: '#ffffff'
  tertiary-container: '#2c0f55'
  on-tertiary-container: '#977bc5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1b1c1c'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#fcdfa5'
  secondary-fixed-dim: '#dfc38b'
  on-secondary-fixed: '#251a00'
  on-secondary-fixed-variant: '#574418'
  tertiary-fixed: '#ecdcff'
  tertiary-fixed-dim: '#d5baff'
  on-tertiary-fixed: '#26074f'
  on-tertiary-fixed-variant: '#53397d'
  background: '#fcf9f2'
  on-background: '#1c1c18'
  surface-variant: '#e5e2db'
typography:
  hero-xl:
    fontFamily: Epilogue
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 76px
    letterSpacing: -0.03em
  hero-lg:
    fontFamily: Epilogue
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  serif-sub:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
  body-reg:
    fontFamily: Newsreader
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-caps:
    fontFamily: Epilogue
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  background-ghost:
    fontFamily: Epilogue
    fontSize: 120px
    fontWeight: '900'
    lineHeight: 110px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  safe-margin: 32px
  gutter: 16px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
This design system is anchored in **Luxury Editorial Minimalism**. It balances the weight of heritage with the clarity of modern digital products. The aesthetic is "disciplined"—every element exists for a reason, surrounded by generous negative space to allow the content to breathe.

The emotional response should be one of calm authority. It targets a sophisticated audience that values substance over hype. The visual style blends tactile, skeumorphic elements (vintage pocket watches, paper textures) with a clean, grid-based layout. Atmospheric depth is achieved through cinematic lighting, subtle grain, and "ghost" typography that feels etched into the background.

## Colors
The palette is rooted in organic, architectural tones. The primary background is a warm **Ivory**, providing a softer, more premium feel than pure white. **Deep Charcoal** is used for the majority of the text to maintain high readability without the harshness of true black.

**Accents:**
- **Muted Gold/Bronze:** Reserved for high-level branding, pocket watch highlights, and thin decorative lines.
- **Solution Purple:** Used strategically to denote growth, transformation, or "the fix."
- **Soft Error Red:** A desaturated, earthy red for negative states or corrections.
- **Atmospheric Tones:** Gradients should transition from Ivory to a Soft Gray to simulate a cinematic light falloff originating from the top-right corner.

## Typography
The system employs a high-contrast typographic pairing. **Epilogue** (Sans-serif) provides a modern, bold weight for hero words that demand immediate attention. **Newsreader** (Serif) is used for supporting narrative lines, creating a literary, editorial feel.

A signature element of this system is the **Background Ghost Typography**. Use Epilogue at massive scales, set to extremely low opacity (4-6%), placed behind the main content to create a sense of environmental depth. Hero text often features a "minimalist curved underline" or a "solution purple" highlight to guide the eye.

## Layout & Spacing
This system utilizes a **9:16 Vertical Fluid Grid** optimized for mobile storyboards. 

**Layout Philosophy:**
- **The Golden Mean:** Place key focal points (like the pocket watch motifs or primary text) along the thirds.
- **Negative Space:** A minimum 32px safe-margin is maintained on all sides. Content should feel "floated" rather than packed.
- **Balanced Framing:** Use top-right lighting to create a natural diagonal flow toward the bottom-left. 
- **The "Watch" Corners:** Vintage motifs are anchored in the top-left and bottom-right corners, partially clipped by the frame to suggest a world beyond the screen.

## Elevation & Depth
Elevation is handled through **Cinematic Layering** rather than traditional dropshadows. 

1.  **Level 0 (Atmospheric):** Subtle grain, dust particles, and ghost typography.
2.  **Level 1 (Surface):** The paper-textured backgrounds with light falloff.
3.  **Level 2 (Content):** Text and UI elements. These cast **Soft Falloff Shadows**—long, low-opacity (10-15%) blurs that mimic a distant light source from the top-right.
4.  **Level 3 (Tactile):** High-fidelity assets like the pocket watches or "stuck" paper notes. These feature more defined shadows to appear as if they are resting on top of the glass.

## Shapes
The shape language is primarily **geometric and sharp**, reflecting the disciplined editorial style. 
- **Containers:** Use 4px (Soft) corner radii for a subtle "paper-cut" feel. 
- **Buttons/Chips:** Slightly more rounded (8px) to distinguish them as interactive elements.
- **Accents:** Use ultra-thin (1pt) curved lines for emphasis. These should feel hand-drawn but precise, like a draftsman's tool.

## Components
**Buttons (CTAs):**
Large, rectangular blocks with minimal rounding. Usually filled with "Solution Purple" or "Deep Charcoal." Typography inside is `label-caps` for a professional finish.

**Cards & Notes:**
Styled to look like physical artifacts. Use a slight "grain" texture and a 1px border that is 10% darker than the background color. "Torn edges" or "staple" motifs can be used for secondary information blocks.

**Input Fields/Selection:**
Minimalist underlines or ghost-filled boxes. For "Incorrect/Correct" states, use the `error_red` and `primary_color_hex` with small iconography (X and Checkmark) in a thin, elegant weight.

**The Timekeeper:**
A persistent UI element in the corner (often top-left) featuring the vintage pocket watch. This acts as a progress indicator or a visual anchor for the "timeless" theme.

**Progress Bars:**
A thin, muted gold line at the very top or bottom of the screen, with no container—just the line growing across the safe-margin.