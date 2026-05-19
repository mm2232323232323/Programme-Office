# EVIRA 2.0: ENTERPRISE VISUAL IDENTITY REFERENCE ARCHITECTURE
## Brand-as-Code for Vibe Coding Systems

**Document Version:** 2.0  
**Classification:** Engineering Standard | Non-Negotiable  
**Effective Date:** January 2026  
**Governance Authority:** DXC Enterprise Architecture Board  

---

## EXECUTIVE SUMMARY

EVIRA 2.0 represents the evolution from static brand guidelines into **executable design specifications** that eliminate "AI slop" in automated development environments. This document bridges creative vision with engineering precision, encoding the DXC brand into deterministic, machine-readable instructions.

### Strategic Intent

In the age of AI-powered development tools (Replit Agent, Bolt.new, Cursor, v0, etc.), visual inconsistency is not a design problem—it's a **systems architecture failure**. EVIRA 2.0 transforms brand equity into a computational asset that ensures every AI-generated interface carries DXC's visual DNA.

### Core Philosophy

**"ENGINEERED, NOT DECORATIVE"**  
Every design decision in this document is rationalized through:
- **Precision Engineering:** Exact measurements, not approximations
- **Systemic Consistency:** Patterns that scale across contexts
- **Accessibility First:** WCAG AA as P0 requirement
- **AI-Readability:** Specifications optimized for LLM comprehension

---

## 1. DESIGN TOKEN ARCHITECTURE

### 1.1 Color System (Normative Specification)

DXC's color palette is structured in three semantic layers following the **70/18/10 rule**:
- **70%** Background Layer (Canvas + White)
- **18%** Information Layer (Midnight Blue text)
- **10%** Accent/Interaction Layer (Royal, Red, Gold)

#### 1.1.1 Core Palette (CSS Custom Properties)

```css
:root {
  /* ============================================
     PRIMARY BACKGROUNDS (70% of viewport)
     Usage: App backgrounds, page foundation
     ============================================ */
  --dxc-canvas:        #F6F3F0;  /* Default app background */
  --dxc-white:         #FFFFFF;  /* Cards, containers, elevated surfaces */
  
  /* ============================================
     PRIMARY INFORMATION (18% of viewport)
     Usage: Text, navigation, structural elements
     ============================================ */
  --dxc-midnight-blue: #0E1020;  /* Primary text, headers, nav bars */
  
  /* ============================================
     ACCENTS & INTERACTION (10% of viewport)
     Usage: Buttons, links, calls-to-action
     ============================================ */
  --dxc-royal:         #004AAC;  /* Primary buttons, primary links */
  --dxc-red:           #D14600;  /* Alerts, high-priority CTA */
  --dxc-gold:          #FFAE41;  /* Highlights, data visualization */
  --dxc-true-blue:     #4995FF;  /* Secondary interactions, hover states */
  
  /* ============================================
     SECONDARY ACCENTS (Data Visualization Only)
     CRITICAL: Never use for text or functional UI
     ============================================ */
  --dxc-sky:           #A1E6FF;  /* Chart accents, secondary data series */
  --dxc-peach:         #FFC982;  /* Chart accents, secondary data series */
  --dxc-melon:         #FF7E51;  /* Chart accents, secondary data series */
}
```

#### 1.1.2 Gradient Specification (Brand Signature)

DXC's gradient is a **kinetic visual signature** representing "forward momentum." It appears in high-impact moments (loaders, hero sections, progress indicators).

**Gradient DNA:**
```css
/* Horizontal flow: Blue → Gold → Blue */
.dxc-gradient-primary {
  background: linear-gradient(
    90deg,
    #004AAC 0%,     /* Royal Blue (left) */
    #FFAE41 50%,    /* Gold (center) */
    #4995FF 100%    /* True Blue (right) */
  );
}

/* Vertical variant (for vertical UI elements) */
.dxc-gradient-vertical {
  background: linear-gradient(
    180deg,
    #004AAC 0%,
    #FFAE41 50%,
    #4995FF 100%
  );
}
```

**Usage Rules:**
- ✅ **APPROVED:** Loading indicators, progress bars, hero sections, decorative dividers
- ❌ **PROHIBITED:** Button fills, text backgrounds, over photography

#### 1.1.3 Accessibility Compliance Matrix (WCAG AA Minimum)

| Foreground       | Background      | Contrast Ratio | WCAG Level | Approved Use Case           |
|------------------|-----------------|----------------|------------|-----------------------------|
| `#0E1020` (Midnight) | `#F6F3F0` (Canvas) | **11.2:1**     | AAA        | ✅ Body text, headers        |
| `#0E1020` (Midnight) | `#FFFFFF` (White)  | **14.5:1**     | AAA        | ✅ Body text, headers        |
| `#FFFFFF` (White)    | `#0E1020` (Midnight) | **14.5:1**   | AAA        | ✅ Inverted UI, dark mode    |
| `#004AAC` (Royal)    | `#FFFFFF` (White)  | **5.8:1**      | AA         | ✅ Links, buttons (large text) |
| `#FFAE41` (Gold)     | `#FFFFFF` (White)  | **2.1:1**      | ❌ FAIL    | ❌ Never for functional text |
| `#FFC982` (Peach)    | `#FFFFFF` (White)  | **1.8:1**      | ❌ FAIL    | ❌ Data viz only, no text    |

**CRITICAL SAFETY RULE:**  
Accent colors (Gold, Peach, Melon, Sky) **MUST NEVER** be used for functional text. These colors exist exclusively for non-text graphical elements.

---

## 2. TYPOGRAPHY SYSTEM

### 2.1 Typeface Stack

DXC employs a **dual-typeface strategy**:

**Primary (Headlines & Brand Moments):**
- **GT Standard Extended** (Medium, Bold)
- Purpose: High-impact headers, hero text, brand declarations
- Tracking: +3% to +5% for all-caps usage

**Secondary (UI & Body Content):**
- **Inter** (Regular, Medium, Semibold, Bold)
- Purpose: Data grids, forms, UI controls, body copy
- Fallback: System font stack → `Arial, Helvetica, sans-serif`

**Global Localization:**
- **Noto Sans** family for Arabic, Hebrew, CJK scripts

#### 2.1.1 Type Scale (Modular Scale: 1.250 — Major Third)

```css
:root {
  /* Base size: 16px = 1rem */
  --font-size-xs:    0.64rem;  /* 10.24px */
  --font-size-sm:    0.80rem;  /* 12.8px  */
  --font-size-base:  1.00rem;  /* 16px    */
  --font-size-md:    1.25rem;  /* 20px    */
  --font-size-lg:    1.563rem; /* 25px    */
  --font-size-xl:    1.953rem; /* 31.25px */
  --font-size-2xl:   2.441rem; /* 39px    */
  --font-size-3xl:   3.052rem; /* 48.83px */
  --font-size-4xl:   3.815rem; /* 61px    */
  
  /* Line Heights */
  --line-height-tight:   1.2;
  --line-height-normal:  1.5;
  --line-height-relaxed: 1.75;
}
```

#### 2.1.2 Typographic Hierarchy (Component Specifications)

```css
/* H1: Page Titles */
.dxc-h1 {
  font-family: 'GT Standard Extended', sans-serif;
  font-weight: 700; /* Bold */
  font-size: var(--font-size-4xl); /* 61px */
  line-height: var(--line-height-tight);
  letter-spacing: 0.03em; /* 3% tracking */
  color: var(--dxc-midnight-blue);
  text-transform: uppercase; /* Brand standard for H1 */
}

/* H2: Section Headers */
.dxc-h2 {
  font-family: 'GT Standard Extended', sans-serif;
  font-weight: 600; /* Medium */
  font-size: var(--font-size-3xl); /* 48.83px */
  line-height: var(--line-height-tight);
  letter-spacing: 0.04em;
  color: var(--dxc-midnight-blue);
}

/* H3-H6: Subsection Headers */
.dxc-h3 {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: var(--font-size-2xl);
  line-height: var(--line-height-normal);
  color: var(--dxc-midnight-blue);
}

/* Body Text */
.dxc-body {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: var(--font-size-base); /* 16px */
  line-height: var(--line-height-relaxed);
  color: var(--dxc-midnight-blue);
}

/* Small/Legal Text */
.dxc-small {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-normal);
  color: var(--dxc-midnight-blue);
  opacity: 0.75;
}
```

---

## 3. SPACING SYSTEM

### 3.1 8-Point Grid (Baseline Grid)

All spacing follows an **8px baseline grid** for vertical rhythm and horizontal consistency.

```css
:root {
  --space-1:  0.5rem;  /* 8px   */
  --space-2:  1.0rem;  /* 16px  */
  --space-3:  1.5rem;  /* 24px  */
  --space-4:  2.0rem;  /* 32px  */
  --space-5:  2.5rem;  /* 40px  */
  --space-6:  3.0rem;  /* 48px  */
  --space-8:  4.0rem;  /* 64px  */
  --space-10: 5.0rem;  /* 80px  */
  --space-12: 6.0rem;  /* 96px  */
  --space-16: 8.0rem;  /* 128px */
  --space-20: 10.0rem; /* 160px */
  --space-24: 12.0rem; /* 192px */
}
```

### 3.2 Container & Layout Specifications

```css
:root {
  /* Maximum content width */
  --container-max-width: 1440px;
  
  /* Responsive breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
  
  /* Section padding */
  --section-padding-y: var(--space-16); /* 128px vertical */
  --section-padding-x: var(--space-6);  /* 48px horizontal */
}
```

---

## 4. ELEVATION & DEPTH

### 4.1 Shadow System

DXC uses **subtle shadows** to create hierarchy without heavy visual weight.

```css
:root {
  /* Card elevations */
  --shadow-sm:  0 1px 2px rgba(14, 16, 32, 0.04);
  --shadow-md:  0 2px 8px rgba(14, 16, 32, 0.08);
  --shadow-lg:  0 8px 16px rgba(14, 16, 32, 0.12);
  --shadow-xl:  0 16px 32px rgba(14, 16, 32, 0.16);
  
  /* Focused/Interactive states */
  --shadow-focus: 0 0 0 4px rgba(0, 74, 172, 0.15);
}
```

### 4.2 Z-Index Scale

```css
:root {
  --z-base:       0;
  --z-dropdown:   1000;
  --z-sticky:     1100;
  --z-fixed:      1200;
  --z-modal:      1300;
  --z-popover:    1400;
  --z-tooltip:    1500;
}
```

---

## 5. BORDER RADIUS SYSTEM

### 5.1 Radius Scale

```css
:root {
  --radius-none:  0;
  --radius-sm:    4px;
  --radius-md:    8px;   /* Primary button radius */
  --radius-lg:    12px;
  --radius-xl:    16px;
  --radius-2xl:   24px;
  --radius-full:  9999px; /* Pills, circular avatars */
}
```

**Component-Specific Rules:**
- **Primary Buttons:** `--radius-md` (8px)
- **Secondary/Tertiary Buttons:** `--radius-none` (0px — sharp corners)
- **Input Fields:** `--radius-sm` (4px)
- **Cards:** `--radius-lg` (12px)
- **Modals:** `--radius-xl` (16px)

---

## 6. COMPONENT DNA LIBRARY

This section provides **atomic-level specifications** for every UI component, designed to be directly executable by AI agents.

### 6.1 BUTTONS

#### 6.1.1 Primary Button (Call-to-Action)

**Visual Specification:**
```css
.dxc-btn-primary {
  /* Layout */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2); /* 16px between icon and text */
  padding: 14px 32px;
  min-height: 48px; /* Accessibility: min touch target */
  
  /* Typography */
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: var(--font-size-base);
  letter-spacing: 0.02em;
  text-transform: none;
  
  /* Visual Style */
  background-color: var(--dxc-royal);
  color: var(--dxc-white);
  border: 2px solid var(--dxc-royal);
  border-radius: var(--radius-md); /* 8px */
  box-shadow: var(--shadow-sm);
  
  /* Interaction */
  cursor: pointer;
  transition: all 180ms cubic-bezier(0.4, 0, 0.2, 1);
}

.dxc-btn-primary:hover {
  background-color: #003A8C; /* 15% darker Royal */
  border-color: #003A8C;
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.dxc-btn-primary:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}

.dxc-btn-primary:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}

.dxc-btn-primary:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
```

**AI Agent Instructions:**
```markdown
PRIMARY BUTTON RULES:
1. ALWAYS use 8px border-radius (--radius-md)
2. Minimum height: 48px (accessibility requirement)
3. Font weight: 600 (Semibold)
4. Background: Royal Blue (#004AAC)
5. Include hover, focus, and disabled states
6. Add 180ms transition for smooth interactions
7. Icon placement: 16px gap between icon and text
8. Padding: 14px vertical, 32px horizontal
```

#### 6.1.2 Secondary Button (Supporting Actions)

```css
.dxc-btn-secondary {
  /* Inherits most properties from .dxc-btn-primary */
  background-color: transparent;
  color: var(--dxc-royal);
  border: 2px solid var(--dxc-royal);
  border-radius: var(--radius-none); /* 0px — Sharp corners */
  box-shadow: none;
}

.dxc-btn-secondary:hover {
  background-color: rgba(0, 74, 172, 0.04);
  color: #003A8C;
  border-color: #003A8C;
}
```

**AI Agent Instructions:**
```markdown
SECONDARY BUTTON RULES:
1. ALWAYS use 0px border-radius (sharp corners — key differentiator)
2. Transparent background, Royal Blue border
3. Same padding and height as primary button
4. Hover: Add subtle 4% opacity Royal Blue background
5. Never use gradient or shadow
```

#### 6.1.3 Tertiary Button (Low-Emphasis Actions)

```css
.dxc-btn-tertiary {
  background-color: transparent;
  color: var(--dxc-royal);
  border: none;
  border-radius: var(--radius-none);
  padding: 8px 16px; /* Lighter padding */
  box-shadow: none;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.dxc-btn-tertiary:hover {
  color: #003A8C;
  text-decoration-thickness: 2px;
}
```

---

### 6.2 INPUT FIELDS

#### 6.2.1 Text Input (Default State)

```css
.dxc-input {
  /* Layout */
  width: 100%;
  padding: 12px 16px;
  min-height: 48px;
  
  /* Typography */
  font-family: 'Inter', sans-serif;
  font-size: var(--font-size-base);
  color: var(--dxc-midnight-blue);
  
  /* Visual Style */
  background-color: var(--dxc-white);
  border: 1px solid rgba(14, 16, 32, 0.2);
  border-radius: var(--radius-sm); /* 4px */
  box-shadow: inset 0 1px 2px rgba(14, 16, 32, 0.04);
  
  /* Interaction */
  transition: all 180ms ease;
}

.dxc-input:hover {
  border-color: var(--dxc-royal);
}

.dxc-input:focus {
  outline: none;
  border-color: var(--dxc-royal);
  box-shadow: var(--shadow-focus);
}

.dxc-input::placeholder {
  color: rgba(14, 16, 32, 0.4);
}

.dxc-input:disabled {
  background-color: rgba(246, 243, 240, 0.5);
  cursor: not-allowed;
  opacity: 0.6;
}
```

**AI Agent Instructions:**
```markdown
INPUT FIELD RULES:
1. Always use 4px border-radius
2. White background (#FFFFFF)
3. 1px border: rgba(14, 16, 32, 0.2)
4. Focus state: Royal Blue border + focus ring shadow
5. Placeholder text: 40% opacity Midnight Blue
6. Minimum height: 48px (accessibility)
```

---

### 6.3 CARDS

#### 6.3.1 Standard Card

```css
.dxc-card {
  /* Layout */
  padding: var(--space-6); /* 48px */
  
  /* Visual Style */
  background-color: var(--dxc-white);
  border: 1px solid rgba(14, 16, 32, 0.08);
  border-radius: var(--radius-lg); /* 12px */
  box-shadow: var(--shadow-md);
  
  /* Interaction */
  transition: all 200ms ease;
}

.dxc-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

**AI Agent Instructions:**
```markdown
CARD RULES:
1. Always use 12px border-radius
2. White background with subtle border
3. Medium shadow (--shadow-md)
4. Padding: 48px on all sides
5. Hover: Lift by 2px with enhanced shadow
6. Use for: content blocks, feature cards, product listings
```

---

## 7. ICONOGRAPHY STANDARDS

### 7.1 Icon Library

**Mandated Source:** Font Awesome 7 Sharp (Pro)

**Rationale:** Sharp icons align with DXC's "Engineered, Not Decorative" philosophy. The geometric precision of right-angle corners reinforces visual consistency with the logo's angular "X" letterform.

### 7.2 Icon Sizing Scale

```css
:root {
  --icon-xs:  16px;
  --icon-sm:  20px;
  --icon-md:  24px;  /* Default size */
  --icon-lg:  32px;
  --icon-xl:  48px;
  --icon-2xl: 64px;
}
```

### 7.3 Usage Rules

```css
/* Inline icons (within text or buttons) */
.dxc-icon {
  width: var(--icon-md);
  height: var(--icon-md);
  color: currentColor; /* Inherits text color */
  flex-shrink: 0;
}

/* Standalone decorative icons */
.dxc-icon-decorative {
  width: var(--icon-xl);
  height: var(--icon-xl);
  color: var(--dxc-royal);
}
```

**AI Agent Instructions:**
```markdown
ICON RULES:
1. ONLY use Font Awesome 7 Sharp icons
2. Never mix icon styles (no Material, Bootstrap, or custom SVGs)
3. Default size: 24px
4. Icons in buttons: 20px with 16px gap from text
5. Color: Inherit from parent (use currentColor)
6. Functional icons must have accessible labels (aria-label)
```

---

## 8. ANIMATION & MOTION

### 8.1 Easing Functions

```css
:root {
  --ease-in:        cubic-bezier(0.4, 0, 1, 1);
  --ease-out:       cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:    cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce:    cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

### 8.2 Duration Scale

```css
:root {
  --duration-fast:   100ms;
  --duration-base:   180ms; /* Default for most interactions */
  --duration-slow:   300ms;
  --duration-slower: 500ms;
}
```

### 8.3 Motion Principles

**Brand Motion Philosophy:**
- **Purposeful, Not Playful:** Animations serve functional clarity, not decoration
- **Smooth & Engineered:** Use standard easing curves, avoid bouncy/elastic effects
- **Subtle Lift:** Hover states translate elements upward by 1-2px to suggest interactivity

```css
/* Standard hover transition */
.dxc-interactive {
  transition: all var(--duration-base) var(--ease-out);
}

.dxc-interactive:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
```

---

## 9. ACCESSIBILITY REQUIREMENTS (P0 - NON-NEGOTIABLE)

### 9.1 Contrast Ratios

All text and interactive elements MUST meet:
- **Body Text:** Minimum 4.5:1 contrast ratio (WCAG AA)
- **Large Text (18pt+):** Minimum 3:1 contrast ratio
- **Non-Text (icons, buttons):** Minimum 3:1 contrast ratio

### 9.2 Focus Indicators

All interactive elements MUST have visible focus states:
```css
.dxc-focusable:focus-visible {
  outline: none;
  box-shadow: 0 0 0 4px rgba(0, 74, 172, 0.15);
}
```

### 9.3 Touch Targets

All interactive elements MUST have minimum dimensions:
- **Minimum Width:** 44px
- **Minimum Height:** 44px
- **Recommended:** 48px × 48px

### 9.4 Keyboard Navigation

All functionality MUST be keyboard-accessible:
- Tab order follows logical reading sequence
- Enter/Space activates buttons and links
- Escape closes modals and dropdowns
- Arrow keys navigate menus and sliders

---

## 10. RESPONSIVE BREAKPOINT STRATEGY

### 10.1 Breakpoint Definitions

```css
/* Mobile-first approach */
:root {
  --screen-sm:  640px;   /* Tablet portrait */
  --screen-md:  768px;   /* Tablet landscape */
  --screen-lg:  1024px;  /* Desktop */
  --screen-xl:  1280px;  /* Large desktop */
  --screen-2xl: 1536px;  /* Ultra-wide */
}
```

### 10.2 Typography Scaling

```css
/* Base: Mobile */
html {
  font-size: 16px;
}

/* Tablet */
@media (min-width: 768px) {
  html {
    font-size: 17px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  html {
    font-size: 18px;
  }
}
```

### 10.3 Layout Patterns

**Mobile (< 640px):**
- Single column
- Full-width cards
- Stacked navigation

**Tablet (640px - 1023px):**
- Two-column grids
- Collapsed sidebars
- Horizontal tabs

**Desktop (≥ 1024px):**
- Multi-column layouts
- Persistent sidebars
- Mega menus

---

---

## 11. ADVANCED COMPONENT PATTERNS

### 11.1 NAVIGATION SYSTEMS

#### 11.1.1 Primary Navigation Bar

```css
.dxc-navbar {
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6); /* 32px vertical, 48px horizontal */
  height: 80px;
  
  /* Visual Style */
  background-color: var(--dxc-midnight-blue);
  color: var(--dxc-white);
  box-shadow: 0 2px 8px rgba(14, 16, 32, 0.1);
  
  /* Positioning */
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.dxc-navbar-link {
  padding: var(--space-2) var(--space-3);
  color: var(--dxc-white);
  font-weight: 500;
  text-decoration: none;
  border-bottom: 3px solid transparent;
  transition: all var(--duration-base) var(--ease-out);
}

.dxc-navbar-link:hover {
  color: var(--dxc-gold);
  border-bottom-color: var(--dxc-gold);
}

.dxc-navbar-link.active {
  border-bottom-color: var(--dxc-royal);
}
```

**AI Agent Instructions:**
```markdown
NAVIGATION BAR RULES:
1. Background: Midnight Blue (#0E1020)
2. Height: 80px fixed
3. Sticky positioning at top
4. Logo: Left-aligned, minimum 100px width
5. Links: White text, Gold hover state
6. Active state: Royal Blue underline (3px)
7. Mobile: Hamburger menu at 768px breakpoint
```

---

### 11.2 DATA VISUALIZATION

#### 11.2.1 Chart Color Sequence

For any multi-series data visualization, apply colors in this **exact order**:

```css
:root {
  /* Data Series Colors (Applied in sequence) */
  --chart-color-1: #0E1020; /* Midnight Blue */
  --chart-color-2: #004AAC; /* Royal */
  --chart-color-3: #D14600; /* Red */
  --chart-color-4: #FFAE41; /* Gold */
  --chart-color-5: #4995FF; /* True Blue */
  --chart-color-6: #A1E6FF; /* Sky */
  --chart-color-7: #FFC982; /* Peach */
  --chart-color-8: #FF7E51; /* Melon */
}
```

**AI Agent Instructions:**
```markdown
DATA VISUALIZATION RULES:
1. Always start with Midnight Blue as Series 1
2. Follow the exact sequence above
3. Never randomize colors
4. For single-series charts: Use gradient (Blue → Gold → Blue)
5. Avoid pie charts; prefer bar or line charts
6. Always include accessible alt text and data tables
7. Chart backgrounds: Canvas (#F6F3F0)
8. Grid lines: rgba(14, 16, 32, 0.1)
```

#### 11.2.2 Progress Indicators

```css
.dxc-progress-bar {
  width: 100%;
  height: 8px;
  background-color: rgba(14, 16, 32, 0.08);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.dxc-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #004AAC 0%, #FFAE41 50%, #4995FF 100%);
  transition: width 400ms var(--ease-out);
}
```

---

### 11.3 FORM LAYOUTS

#### 11.3.1 Form Field Container

```css
.dxc-form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2); /* 16px between label and input */
  margin-bottom: var(--space-4); /* 32px between fields */
}

.dxc-form-label {
  font-family: 'Inter', sans-serif;
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--dxc-midnight-blue);
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.dxc-form-helper {
  font-size: var(--font-size-sm);
  color: rgba(14, 16, 32, 0.6);
  margin-top: var(--space-1);
}

.dxc-form-error {
  font-size: var(--font-size-sm);
  color: var(--dxc-red);
  margin-top: var(--space-1);
}
```

**AI Agent Instructions:**
```markdown
FORM FIELD RULES:
1. Labels: Uppercase, 600 weight, 12.8px size
2. 16px gap between label and input
3. 32px margin between field groups
4. Error messages: Red (#D14600), below input
5. Helper text: 60% opacity Midnight Blue
6. Required fields: Red asterisk after label
7. Group related fields with fieldset + legend
```

---

### 11.4 MODAL DIALOGS

```css
.dxc-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(14, 16, 32, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
  backdrop-filter: blur(4px);
}

.dxc-modal {
  background-color: var(--dxc-white);
  border-radius: var(--radius-xl); /* 16px */
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  padding: var(--space-8); /* 64px */
}

.dxc-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-6);
}

.dxc-modal-title {
  font-family: 'GT Standard Extended', sans-serif;
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--dxc-midnight-blue);
}

.dxc-modal-close {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  border: none;
  background: transparent;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out);
}

.dxc-modal-close:hover {
  background-color: rgba(14, 16, 32, 0.04);
}
```

**AI Agent Instructions:**
```markdown
MODAL DIALOG RULES:
1. Overlay: 60% opacity Midnight Blue with 4px blur
2. Modal: 16px border-radius, max-width 600px
3. Padding: 64px on all sides
4. Close button: Top-right, circular, 40px × 40px
5. Title: GT Standard Extended, 39px
6. Escape key must close modal
7. Focus trap: Tab cycles within modal
8. Overlay click closes modal
```

---

## 12. LOGO USAGE & CLEAR SPACE

### 12.1 Logo Specifications

**Minimum Width (Digital):** 100px  
**Clear Space:** Minimum of **0.5x logo height** on all sides  
**Preferred Formats:**
- SVG (vector, preferred for web)
- PNG (transparent background, 4x resolution for retina)

### 12.2 Logo Variants

```markdown
PRIMARY LOCKUP (Logo + Tagline)
- Use on: Marketing materials, landing pages, hero sections
- Tagline: "Impossible. Delivered."
- Placement: Below logo, centered

LOGO ONLY (No Tagline)
- Use on: Internal tools, application headers, small contexts
- Context: Established brand environments where tagline is redundant
```

### 12.3 Logo Background Requirements

```css
/* Approved backgrounds for logo placement */
.logo-background-approved {
  /* Option 1: Canvas */
  background-color: #F6F3F0;
  
  /* Option 2: White */
  background-color: #FFFFFF;
  
  /* Option 3: Midnight Blue (use white logo variant) */
  background-color: #0E1020;
}
```

**PROHIBITED:**
- ❌ Placing logo on gradient backgrounds
- ❌ Stretching or skewing logo proportions
- ❌ Outlining or adding drop shadows to logo
- ❌ Changing logo colors (except approved white variant)
- ❌ Using low-resolution or pixelated versions

---

## 13. PHOTOGRAPHY & IMAGERY STYLE

### 13.1 Image Style Guidelines

**Visual Themes:**
1. **Monumental Scale:** Humans interacting with massive machinery/infrastructure
2. **Pristine Environments:** Clean, light grey/white industrial settings
3. **Human + Technology:** People working alongside advanced systems
4. **Precision Engineering:** Close-ups of engineered components

**Color Treatment:**
- Desaturate images by 15-20% for brand consistency
- Slight blue color grade to align with palette
- Avoid overly saturated or vibrant photography

### 13.2 Image Overlays

When placing text over images:

```css
.dxc-image-overlay {
  position: relative;
}

.dxc-image-overlay::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(14, 16, 32, 0) 0%,
    rgba(14, 16, 32, 0.7) 100%
  );
}

.dxc-image-overlay-content {
  position: relative;
  z-index: 1;
  color: var(--dxc-white);
}
```

**AI Agent Instructions:**
```markdown
IMAGE OVERLAY RULES:
1. Gradient: Transparent top → 70% Midnight Blue bottom
2. Text must be white with minimum 4.5:1 contrast
3. Never place colored text on images
4. Preferred placement: Bottom third of image
5. Add subtle vignette for readability
```

---

## 14. MICROCOPY & VOICE

### 14.1 Tone Characteristics

**Brand Voice:** Quiet confidence. Profound precision. Engineered intelligence.

**Writing Principles:**
- **Direct:** No fluff. High-density information.
- **Confident:** Avoid hedging language ("might," "could," "maybe")
- **Precise:** Use specific metrics and technical accuracy
- **Human+:** Frame AI as augmenting human capability, not replacing it

### 14.2 Example Microcopy

```markdown
❌ BAD: "Our AI might be able to help you with that task."
✅ GOOD: "Our AI analyzes 10,000 data points per second to deliver insights."

❌ BAD: "Click here to see more!"
✅ GOOD: "Explore our automotive platform"

❌ BAD: "We're pretty good at what we do."
✅ GOOD: "60+ years engineering enterprise solutions."

❌ BAD: "AI is taking over!"
✅ GOOD: "Human ingenuity. AI acceleration."
```

### 14.3 Button & CTA Language

```markdown
PRIMARY ACTIONS:
- "Get Started"
- "Explore Platform"
- "Request Demo"
- "View Solutions"

SECONDARY ACTIONS:
- "Learn More"
- "See Documentation"
- "Contact Sales"

AVOID:
- "Click Here"
- "Submit"
- "Enter" (use specific action verb)
```

---

## 15. AI AGENT SYSTEM PROMPTS

This section provides **copy-paste system prompts** for AI coding agents (Cursor, Replit, Bolt.new, v0, etc.) to ensure brand-compliant code generation.

### 15.1 UNIVERSAL AGENT PROMPT (Base Layer)

```markdown
# DXC TECHNOLOGY BRAND SYSTEM — MANDATORY COMPLIANCE

You are building an application for DXC Technology. Every line of code you generate MUST adhere to the DXC Enterprise Visual Identity Reference Architecture (EVIRA 2.0).

## CORE COLOR PALETTE (Exact HEX Values Required)
- Canvas (Background): #F6F3F0
- White (Containers): #FFFFFF
- Midnight Blue (Text): #0E1020
- Royal Blue (Primary CTA): #004AAC
- Red (Alerts): #D14600
- Gold (Highlights): #FFAE41
- True Blue (Secondary): #4995FF

CRITICAL: Never use colors outside this palette. Never approximate or modify these hex values.

## TYPOGRAPHY RULES
- Headlines: 'GT Standard Extended' (Medium 600, Bold 700)
- Body/UI: 'Inter' (Regular 400, Medium 500, Semibold 600)
- Base font size: 16px (1rem)
- Line height: 1.5 for body, 1.2 for headers

## SPACING SYSTEM
- All spacing uses 8px baseline grid
- Available units: 8px, 16px, 24px, 32px, 40px, 48px, 64px, 80px, 96px, 128px
- Never use arbitrary spacing values

## COMPONENT-SPECIFIC RULES

### Buttons
PRIMARY BUTTON:
- Background: #004AAC (Royal Blue)
- Text: #FFFFFF (White)
- Border-radius: 8px
- Padding: 14px 32px
- Min-height: 48px
- Font-weight: 600
- Hover: Darken 15%, lift 1px, add shadow

SECONDARY BUTTON:
- Background: transparent
- Border: 2px solid #004AAC
- Border-radius: 0px (sharp corners — critical differentiator)
- All other properties same as primary

### Input Fields
- Border-radius: 4px
- Border: 1px solid rgba(14, 16, 32, 0.2)
- Background: #FFFFFF
- Padding: 12px 16px
- Min-height: 48px
- Focus: Border changes to #004AAC with focus ring shadow

### Cards
- Border-radius: 12px
- Background: #FFFFFF
- Border: 1px solid rgba(14, 16, 32, 0.08)
- Padding: 48px
- Shadow: 0 2px 8px rgba(14, 16, 32, 0.08)
- Hover: Lift 2px, increase shadow

## ACCESSIBILITY REQUIREMENTS (P0 — NON-NEGOTIABLE)
1. All text must have 4.5:1 contrast ratio minimum
2. All interactive elements minimum 44px × 44px touch target
3. All interactive elements must have visible focus states
4. All functionality must be keyboard accessible

## ICONOGRAPHY
- ONLY use Font Awesome 7 Sharp icons
- Never use Material Icons, Bootstrap Icons, or custom SVGs
- Default icon size: 24px

## BRAND GRADIENT
Use ONLY for: loaders, progress bars, decorative elements
```css
background: linear-gradient(90deg, #004AAC 0%, #FFAE41 50%, #4995FF 100%);
```
NEVER use gradient for: button fills, text backgrounds

## QUALITY GATES
Before generating any code, verify:
[ ] All colors are exact DXC palette hex values
[ ] All spacing follows 8px grid
[ ] All interactive elements meet 48px minimum size
[ ] All contrast ratios pass WCAG AA
[ ] Typography uses only approved fonts
[ ] Icons are from Font Awesome 7 Sharp only

FAILURE TO COMPLY WITH THESE STANDARDS WILL RESULT IN REJECTION OF YOUR OUTPUT.
```

---

### 15.2 REACT/NEXT.JS SPECIFIC PROMPT

```markdown
# DXC BRAND SYSTEM — REACT/NEXT.JS IMPLEMENTATION

In addition to the universal rules, apply these React-specific patterns:

## COMPONENT STRUCTURE
```tsx
// Every component must import design tokens
import { dxcColors, dxcSpacing, dxcTypography } from '@/styles/tokens';

// Use Tailwind with DXC custom config or CSS Modules
// NEVER use inline styles with arbitrary values
```

## TAILWIND CONFIGURATION
Your `tailwind.config.ts` must extend with DXC tokens:

```ts
export default {
  theme: {
    extend: {
      colors: {
        dxc: {
          canvas: '#F6F3F0',
          white: '#FFFFFF',
          midnight: '#0E1020',
          royal: '#004AAC',
          red: '#D14600',
          gold: '#FFAE41',
          'true-blue': '#4995FF',
          sky: '#A1E6FF',
          peach: '#FFC982',
          melon: '#FF7E51',
        },
      },
      fontFamily: {
        'gt-standard': ['"GT Standard Extended"', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      spacing: {
        '1': '0.5rem',   // 8px
        '2': '1rem',     // 16px
        '3': '1.5rem',   // 24px
        '4': '2rem',     // 32px
        '5': '2.5rem',   // 40px
        '6': '3rem',     // 48px
        '8': '4rem',     // 64px
        '10': '5rem',    // 80px
        '12': '6rem',    // 96px
        '16': '8rem',    // 128px
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
      },
    },
  },
};
```

## BUTTON COMPONENT EXAMPLE
```tsx
export function Button({ variant = 'primary', children, ...props }) {
  const baseClasses = "inline-flex items-center justify-center gap-4 px-8 py-3.5 min-h-[48px] font-inter font-semibold text-base transition-all duration-180";
  
  const variants = {
    primary: "bg-dxc-royal text-white rounded-md hover:bg-[#003A8C] hover:-translate-y-0.5 hover:shadow-md",
    secondary: "bg-transparent text-dxc-royal border-2 border-dxc-royal rounded-none hover:bg-dxc-royal/5",
    tertiary: "bg-transparent text-dxc-royal underline underline-offset-4 hover:text-[#003A8C]",
  };
  
  return (
    <button className={`${baseClasses} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}
```

## CARD COMPONENT EXAMPLE
```tsx
export function Card({ children, hover = true }) {
  return (
    <div className={`
      bg-white rounded-lg p-12 
      border border-dxc-midnight/8 
      shadow-md
      ${hover ? 'hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200' : ''}
    `}>
      {children}
    </div>
  );
}
```

ALWAYS create reusable components following these patterns. NEVER inline arbitrary Tailwind classes without DXC token mapping.
```

---

### 15.3 HTML/CSS SPECIFIC PROMPT

```markdown
# DXC BRAND SYSTEM — HTML/CSS IMPLEMENTATION

When generating static HTML/CSS, follow these patterns:

## CSS CUSTOM PROPERTIES (Required in every stylesheet)
```css
:root {
  /* Colors */
  --dxc-canvas: #F6F3F0;
  --dxc-white: #FFFFFF;
  --dxc-midnight-blue: #0E1020;
  --dxc-royal: #004AAC;
  --dxc-red: #D14600;
  --dxc-gold: #FFAE41;
  --dxc-true-blue: #4995FF;
  --dxc-sky: #A1E6FF;
  --dxc-peach: #FFC982;
  --dxc-melon: #FF7E51;
  
  /* Typography */
  --font-headline: 'GT Standard Extended', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-size-base: 16px;
  --line-height-base: 1.5;
  
  /* Spacing (8px grid) */
  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2rem;
  --space-5: 2.5rem;
  --space-6: 3rem;
  --space-8: 4rem;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(14, 16, 32, 0.04);
  --shadow-md: 0 2px 8px rgba(14, 16, 32, 0.08);
  --shadow-lg: 0 8px 16px rgba(14, 16, 32, 0.12);
  --shadow-focus: 0 0 0 4px rgba(0, 74, 172, 0.15);
  
  /* Transitions */
  --duration-base: 180ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}
```

## BASE STYLES (Required in every page)
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  line-height: var(--line-height-base);
  color: var(--dxc-midnight-blue);
  background-color: var(--dxc-canvas);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2 {
  font-family: var(--font-headline);
}

h3, h4, h5, h6 {
  font-family: var(--font-body);
  font-weight: 600;
}

a {
  color: var(--dxc-royal);
  text-decoration: none;
  transition: color var(--duration-base) var(--ease-out);
}

a:hover {
  color: #003A8C;
  text-decoration: underline;
}

a:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}
```

## COMPONENT CLASSES
Every generated HTML page must include these utility classes:

```css
/* Button Classes */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 14px 32px;
  min-height: 48px;
  font-weight: 600;
  font-size: var(--font-size-base);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all var(--duration-base) var(--ease-out);
}

.btn-primary {
  background-color: var(--dxc-royal);
  color: var(--dxc-white);
  border-radius: var(--radius-md);
}

.btn-primary:hover {
  background-color: #003A8C;
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-secondary {
  background-color: transparent;
  color: var(--dxc-royal);
  border-color: var(--dxc-royal);
  border-radius: 0; /* Sharp corners */
}

.btn-secondary:hover {
  background-color: rgba(0, 74, 172, 0.04);
}

/* Card Class */
.card {
  background-color: var(--dxc-white);
  border: 1px solid rgba(14, 16, 32, 0.08);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
  transition: all 200ms var(--ease-out);
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* Input Class */
.input {
  width: 100%;
  padding: 12px 16px;
  min-height: 48px;
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--dxc-midnight-blue);
  background-color: var(--dxc-white);
  border: 1px solid rgba(14, 16, 32, 0.2);
  border-radius: var(--radius-sm);
  transition: all var(--duration-base) var(--ease-out);
}

.input:focus {
  outline: none;
  border-color: var(--dxc-royal);
  box-shadow: var(--shadow-focus);
}
```

ALWAYS include these base styles and component classes in generated HTML/CSS.
```

---

## 16. VIBE CODING QUALITY GATES

### 16.1 Pre-Deployment Checklist

Before any AI-generated code goes to production, verify:

**✅ COLOR COMPLIANCE**
- [ ] All colors match exact HEX values from DXC palette
- [ ] No RGB approximations or color deviations
- [ ] Gradient used only in approved contexts
- [ ] Accent colors (Gold, Peach, Melon) never used for text

**✅ TYPOGRAPHY COMPLIANCE**
- [ ] Headlines use GT Standard Extended
- [ ] Body text uses Inter
- [ ] Font sizes follow modular scale
- [ ] Line heights: 1.2 for headers, 1.5+ for body

**✅ SPACING COMPLIANCE**
- [ ] All spacing follows 8px baseline grid
- [ ] No arbitrary margins or paddings
- [ ] Consistent use of spacing tokens

**✅ COMPONENT COMPLIANCE**
- [ ] Primary buttons: 8px radius
- [ ] Secondary buttons: 0px radius (sharp corners)
- [ ] All buttons minimum 48px height
- [ ] Input fields: 4px radius
- [ ] Cards: 12px radius

**✅ ACCESSIBILITY COMPLIANCE**
- [ ] All text meets 4.5:1 contrast minimum
- [ ] All interactive elements ≥ 48px touch target
- [ ] All interactive elements have focus states
- [ ] Keyboard navigation works completely

**✅ ICONOGRAPHY COMPLIANCE**
- [ ] All icons from Font Awesome 7 Sharp
- [ ] No mixed icon libraries
- [ ] Icons have appropriate aria-labels

**✅ RESPONSIVENESS**
- [ ] Mobile-first approach used
- [ ] Breakpoints at 640px, 768px, 1024px
- [ ] Touch targets adequate on mobile (48px min)

---

## 17. COMMON AI SLOP PATTERNS TO AVOID

### 17.1 Anti-Patterns (What NOT to Do)

**❌ SLOP PATTERN #1: Arbitrary Colors**
```css
/* WRONG */
.button {
  background-color: #3B82F6; /* Random blue */
}

/* CORRECT */
.button {
  background-color: var(--dxc-royal); /* #004AAC */
}
```

**❌ SLOP PATTERN #2: Inconsistent Spacing**
```css
/* WRONG */
.card {
  padding: 23px 41px; /* Arbitrary values */
  margin-bottom: 17px;
}

/* CORRECT */
.card {
  padding: var(--space-6); /* 48px */
  margin-bottom: var(--space-4); /* 32px */
}
```

**❌ SLOP PATTERN #3: Mixed Border Radius**
```css
/* WRONG — Inconsistent rounding */
.button-primary { border-radius: 8px; }
.button-secondary { border-radius: 6px; }
.button-tertiary { border-radius: 4px; }

/* CORRECT — Intentional differentiation */
.button-primary { border-radius: 8px; }
.button-secondary { border-radius: 0px; } /* Sharp = secondary */
.button-tertiary { border-radius: 0px; }
```

**❌ SLOP PATTERN #4: Poor Contrast**
```css
/* WRONG */
.text-gold {
  color: #FFAE41; /* Gold on white = 2.1:1 contrast FAIL */
}

/* CORRECT */
.text-primary {
  color: var(--dxc-midnight-blue); /* 14.5:1 contrast PASS */
}
```

**❌ SLOP PATTERN #5: Mixed Font Families**
```css
/* WRONG */
h1 { font-family: 'Poppins'; }
h2 { font-family: 'Roboto'; }
body { font-family: 'Open Sans'; }

/* CORRECT */
h1, h2 { font-family: 'GT Standard Extended'; }
body { font-family: 'Inter'; }
```

---

## 18. IMPLEMENTATION EXAMPLES

### 18.1 Complete Landing Page Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DXC Technology — Solution Name</title>
  <link rel="stylesheet" href="dxc-brand-system.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <!-- Navigation -->
  <nav class="dxc-navbar">
    <img src="dxc-logo.svg" alt="DXC Technology" class="dxc-logo" />
    <ul class="dxc-nav-menu">
      <li><a href="#solutions" class="dxc-navbar-link">Solutions</a></li>
      <li><a href="#industries" class="dxc-navbar-link">Industries</a></li>
      <li><a href="#insights" class="dxc-navbar-link">Insights</a></li>
    </ul>
    <button class="btn btn-primary">Contact Us</button>
  </nav>

  <!-- Hero Section -->
  <section class="hero">
    <div class="container">
      <h1 class="hero-title">HUMAN INGENUITY.<br />AI ACCELERATION.</h1>
      <p class="hero-subtitle">Mastering the complexity of exponential change.</p>
      <div class="hero-cta">
        <button class="btn btn-primary">Explore Solutions</button>
        <button class="btn btn-secondary">Watch Demo</button>
      </div>
    </div>
  </section>

  <!-- Features Grid -->
  <section class="features">
    <div class="container">
      <h2 class="section-title">DELIVERING THE IMPOSSIBLE</h2>
      <div class="feature-grid">
        <div class="card">
          <i class="fa-sharp fa-solid fa-microchip icon-lg"></i>
          <h3>AI-Powered Insights</h3>
          <p>10,000+ data points analyzed per second.</p>
        </div>
        <div class="card">
          <i class="fa-sharp fa-solid fa-shield-check icon-lg"></i>
          <h3>Enterprise Security</h3>
          <p>Zero-trust architecture at scale.</p>
        </div>
        <div class="card">
          <i class="fa-sharp fa-solid fa-rocket icon-lg"></i>
          <h3>Rapid Deployment</h3>
          <p>From concept to production in weeks.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <h2>Ready to master exponential change?</h2>
      <button class="btn btn-primary">Get Started</button>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <p>&copy; 2026 DXC Technology. All rights reserved.</p>
    </div>
  </footer>
</body>
</html>
```

---

## 19. GOVERNANCE & MAINTENANCE

### 19.1 Update Cycle

EVIRA 2.0 is a **living document**. Updates occur:
- **Quarterly:** Minor refinements, new component additions
- **Annually:** Major version updates with strategic changes
- **As-Needed:** Critical fixes for accessibility or compliance

### 19.2 Change Request Process

To propose changes to EVIRA:
1. Submit RFC (Request for Change) to Enterprise Architecture Board
2. Include: Rationale, visual mockups, impact analysis
3. Board reviews within 2 weeks
4. Approved changes incorporated in next quarterly update

### 19.3 Enforcement

**Automated Linting:**
- Stylelint configuration enforcing DXC color palette
- ESLint plugins checking component usage
- CI/CD gates rejecting non-compliant code

**Design Reviews:**
- All UI work requires Architecture Board sign-off before production
- Deviations from EVIRA trigger automated alerts

---

## 20. CONCLUSION

EVIRA 2.0 transforms the DXC brand from a visual guideline into an **executable system architecture**. By encoding design decisions as deterministic rules, we eliminate "AI slop" and ensure that every digital touchpoint—whether hand-coded or AI-generated—carries DXC's visual DNA with engineering precision.

**Key Takeaway:**  
Brand consistency is not a design problem. It's a **systems engineering problem**. EVIRA 2.0 solves it.

---

## APPENDIX A: QUICK REFERENCE CARD

```
┌─────────────────────────────────────────────────────────────────┐
│ DXC EVIRA 2.0 — QUICK REFERENCE                                 │
├─────────────────────────────────────────────────────────────────┤
│ COLORS                                                          │
│  Canvas:       #F6F3F0    │  Royal:    #004AAC                  │
│  Midnight:     #0E1020    │  Red:      #D14600                  │
│  White:        #FFFFFF    │  Gold:     #FFAE41                  │
├─────────────────────────────────────────────────────────────────┤
│ TYPOGRAPHY                                                      │
│  Headlines:    GT Standard Extended (600, 700)                  │
│  Body:         Inter (400, 500, 600)                            │
│  Base Size:    16px / 1rem                                      │
├─────────────────────────────────────────────────────────────────┤
│ SPACING (8px Grid)                                              │
│  8px  16px  24px  32px  48px  64px  128px                       │
├─────────────────────────────────────────────────────────────────┤
│ BORDER RADIUS                                                   │
│  Primary Button:   8px    │  Input:     4px                     │
│  Secondary Button: 0px    │  Card:      12px                    │
├─────────────────────────────────────────────────────────────────┤
│ ACCESSIBILITY                                                   │
│  Min Contrast:     4.5:1                                        │
│  Min Touch Target: 48px × 48px                                  │
│  Focus Indicator:  Required on all interactive elements         │
├─────────────────────────────────────────────────────────────────┤
│ ICONS                                                           │
│  Font Awesome 7 Sharp ONLY                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

**Document Control:**
- Version: 2.0
- Last Updated: January 2026
- Owner: DXC Enterprise Architecture Board
- Classification: Engineering Standard | Mandatory
- Next Review: Q2 2026

---

**END OF EVIRA 2.0 SPECIFICATION**

