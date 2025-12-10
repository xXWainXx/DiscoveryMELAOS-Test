# DiscoveryMELAOS - Brand Style Guide

**Version:** 1.0  
**Last Updated:** January 8, 2026  
**Status:** Official Brand Guidelines

---

## 🎨 Color Palette

### Primary Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Discovery Teal** | `#00B5AD` | `rgb(0, 181, 173)` | Primary brand color, solutions, success states, CTAs |
| **Discovery Navy** | `#002B5B` | `rgb(0, 43, 91)` | Secondary brand color, headings, text, corporate |

### Accent Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Accent Pink** | `#E91E63` | `rgb(233, 30, 99)` | Highlights, special features, attention |
| **Success Green** | `#10B981` | `rgb(16, 185, 129)` | Success messages, positive metrics |
| **Warning Orange** | `#F59E0B` | `rgb(245, 158, 11)` | Warnings, alerts, attention |
| **Error Red** | `#DC2626` | `rgb(220, 38, 38)` | Errors, problems, critical issues |

### Neutral Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Text Dark** | `#1F2937` | `rgb(31, 41, 55)` | Primary text on light backgrounds |
| **Text Light** | `#6B7280` | `rgb(107, 114, 128)` | Secondary text, descriptions |
| **Border Gray** | `#E5E7EB` | `rgb(229, 231, 235)` | Borders, dividers |
| **Background Gray** | `#F9FAFB` | `rgb(249, 250, 251)` | Light backgrounds, cards |

---

## 📐 Typography

### Font Family
- **Primary:** Inter (Google Fonts)
- **Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

### Font Weights
- **Light:** 300 - Taglines, subtitles
- **Regular:** 400 - Body text
- **Medium:** 500 - Emphasized text
- **Semi-Bold:** 600 - Subheadings
- **Bold:** 700 - Headings
- **Extra-Bold:** 800 - Section titles
- **Black:** 900 - Hero titles, large numbers

### Font Sizes

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Hero Title | 72px | 900 | 1.2 |
| Section Title | 48-56px | 800-900 | 1.2 |
| Subsection Title | 36px | 700 | 1.3 |
| Card Title | 24-28px | 700 | 1.4 |
| Body Large | 20px | 400 | 1.8 |
| Body Regular | 16px | 400 | 1.6 |
| Body Small | 14px | 400 | 1.5 |
| Caption | 12px | 600 | 1.4 |

### Text Styles

```css
/* Hero Title */
.hero-title {
    font-size: 72px;
    font-weight: 900;
    line-height: 1.2;
    color: var(--color-secondary);
}

/* Section Title */
.section-title {
    font-size: 48px;
    font-weight: 800;
    line-height: 1.2;
    color: var(--color-secondary);
}

/* Body Text */
.body-text {
    font-size: 16px;
    font-weight: 400;
    line-height: 1.6;
    color: var(--color-text);
}
```

---

## 🎭 Component Styles

### Problem/Solution Boxes

#### Problem Box (Current State)
```css
.problem-box {
    background: linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%);
    border: 2px solid #DC2626;
    border-radius: 20px;
    padding: 40px;
}

.problem-box h3 {
    color: #DC2626;
    font-size: 32px;
    font-weight: 800;
    margin-bottom: 30px;
}

.problem-list li {
    background: white;
    border-left: 4px solid #DC2626;
    padding: 15px 20px;
    margin-bottom: 12px;
    border-radius: 10px;
}

.problem-list li::before {
    content: "🚫";
    font-size: 20px;
}
```

**Visual Example:**
- Background: Soft red gradient (light pink to lighter pink)
- Border: Discovery red (2px solid)
- Title: Red text with 🚫 emoji
- List items: White background with red left border and 🚫 icons

#### Solution Box (DiscoveryMELAOS Solution)
```css
.solution-box {
    background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);
    border: 2px solid var(--color-primary); /* #00B5AD */
    border-radius: 20px;
    padding: 40px;
}

.solution-box h3 {
    color: var(--color-primary); /* #00B5AD */
    font-size: 32px;
    font-weight: 800;
    margin-bottom: 30px;
}

.solution-list li {
    background: white;
    border-left: 4px solid var(--color-primary); /* #00B5AD */
    padding: 15px 20px;
    margin-bottom: 12px;
    border-radius: 10px;
}

.solution-list li::before {
    content: "✅";
    font-size: 20px;
}
```

**Visual Example:**
- Background: Soft teal/green gradient (light mint to lighter mint)
- Border: Discovery teal (2px solid)
- Title: Teal text with ✅ emoji
- List items: White background with teal left border and ✅ icons

---

### Cards

```css
.card {
    background: linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%);
    border: 2px solid rgba(0, 181, 173, 0.2);
    border-radius: 20px;
    padding: 40px;
    transition: all 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    border-color: var(--color-primary);
    box-shadow: 0 20px 60px rgba(0, 181, 173, 0.2);
}

.card-title {
    font-size: 24px;
    font-weight: 700;
    color: var(--color-secondary);
    margin-bottom: 15px;
}
```

---

### Buttons

#### Primary Button
```css
.btn-primary {
    background: var(--color-primary); /* #00B5AD */
    color: white;
    padding: 18px 40px;
    border: none;
    border-radius: 50px;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    background: #008B85; /* Darker teal */
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 181, 173, 0.4);
}
```

#### Secondary Button
```css
.btn-secondary {
    background: white;
    color: var(--color-secondary); /* #002B5B */
    padding: 18px 40px;
    border: 2px solid var(--color-secondary);
    border-radius: 50px;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-secondary:hover {
    background: var(--color-secondary);
    color: white;
    transform: translateY(-3px);
}
```

---

### Badges & Tags

```css
/* Status Badge - Success */
.badge-success {
    padding: 6px 12px;
    background: #D1FAE5;
    color: #065F46;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
}

/* Status Badge - Warning */
.badge-warning {
    padding: 6px 12px;
    background: #FEF3C7;
    color: #92400E;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
}

/* Status Badge - Error */
.badge-error {
    padding: 6px 12px;
    background: #FEE2E2;
    color: #991B1B;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
}
```

---

### Progress Bars

```css
.progress-bar-container {
    width: 100%;
    height: 10px;
    background: #E5E7EB;
    border-radius: 10px;
    overflow: hidden;
}

.progress-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--color-primary), #008B85);
    transition: width 0.3s ease;
}

/* Warning state (80-90%) */
.progress-bar-fill.warning {
    background: linear-gradient(90deg, #F59E0B, #D97706);
}

/* Danger state (90%+) */
.progress-bar-fill.danger {
    background: linear-gradient(90deg, #EF4444, #DC2626);
}
```

---

## 🌈 Gradient Backgrounds

### Primary Gradient (Teal)
```css
background: linear-gradient(135deg, var(--color-primary) 0%, #008B85 100%);
```

### Secondary Gradient (Navy)
```css
background: linear-gradient(135deg, var(--color-secondary) 0%, #001A3A 100%);
```

### Problem Gradient (Red)
```css
background: linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%);
```

### Solution Gradient (Teal/Green)
```css
background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);
```

### Success Gradient (Green)
```css
background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%);
```

---

## 📏 Spacing System

### Padding/Margin Scale
- **xs:** 5px
- **sm:** 10px
- **md:** 15px
- **lg:** 20px
- **xl:** 30px
- **2xl:** 40px
- **3xl:** 60px
- **4xl:** 80px

### Usage Guidelines
- **Card padding:** 40px (2xl)
- **Section padding:** 80px (4xl) vertical, 60px (3xl) horizontal
- **Grid gap:** 20-40px (lg to 2xl)
- **Element spacing:** 15-30px (md to xl)

---

## 🎨 Border Styles

### Border Widths
- **Thin:** 1px - Subtle dividers
- **Regular:** 2px - Cards, boxes, prominent elements
- **Thick:** 4px - Left borders on list items, emphasis

### Border Radius
- **Small:** 8px - Inputs, small cards
- **Medium:** 12px - Cards, containers
- **Large:** 20px - Large boxes, feature cards
- **Pill:** 50px - Buttons, badges, tags

---

## 🔤 Logo Usage

### DiscoveryMELAOS Logo

**HTML Structure:**
```html
<div class="logo">
    Discovery<span style="color: #00B5AD">MELAOS</span>
</div>
```

**CSS Styling:**
```css
.logo {
    font-family: 'Inter', sans-serif;
    font-weight: 900;
    font-size: 42px;
    color: var(--color-secondary); /* Navy for "Discovery" */
}

.logo .melaos {
    color: var(--color-primary); /* Teal for "MELAOS" */
}
```

**Variations:**

1. **Light Background:**
   - Discovery: `#002B5B` (Navy)
   - MELAOS: `#00B5AD` (Teal)

2. **Dark Background:**
   - Discovery: `#FFFFFF` (White)
   - MELAOS: `#00B5AD` (Teal)

3. **All Teal (Special Use):**
   - Both: `#00B5AD` (Teal) - Use sparingly for cohesion

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */

/* Small devices (phones, < 768px) */
@media (max-width: 768px) {
    /* Single column layouts */
    .grid-2, .grid-3, .grid-4 {
        grid-template-columns: 1fr;
    }
    
    /* Smaller font sizes */
    .hero-title { font-size: 48px; }
    .section-title { font-size: 36px; }
}

/* Medium devices (tablets, 768px - 1024px) */
@media (min-width: 768px) and (max-width: 1024px) {
    /* Two column layouts */
    .grid-3, .grid-4 {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Large devices (desktops, > 1024px) */
@media (min-width: 1024px) {
    /* Full layouts */
    .grid-2 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(3, 1fr); }
    .grid-4 { grid-template-columns: repeat(4, 1fr); }
}
```

---

## ✨ Animation & Transitions

### Standard Transitions
```css
/* Default transition for interactive elements */
transition: all 0.3s ease;

/* Hover effects */
element:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 181, 173, 0.3);
}
```

### Slide-In Animation
```css
@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.animated-element {
    animation: slideIn 0.6s ease-out;
}
```

### Pulse Animation (Background)
```css
@keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 0.8; }
}

.pulse-background {
    animation: pulse 15s ease-in-out infinite;
}
```

---

## 🎯 Icon Usage

### Emoji Icons (Preferred)
- **Problems:** 🚫 (Red)
- **Solutions:** ✅ (Green/Teal)
- **Success:** ✓ (Green)
- **Warning:** ⚠️ (Orange)
- **Error:** 🚨 (Red)
- **Features:** 🎓 💡 🤖 📊 📈 🔗
- **Actions:** 📧 📱 🌐 🖨️ 📥 🔄

### Font Awesome (Alternative)
If using Font Awesome icons:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
```

---

## 📋 CSS Variables

```css
:root {
    /* Primary Colors */
    --color-primary: #00B5AD;
    --color-secondary: #002B5B;
    --color-accent: #E91E63;
    
    /* Status Colors */
    --color-success: #10B981;
    --color-warning: #F59E0B;
    --color-error: #DC2626;
    
    /* Text Colors */
    --color-text: #1F2937;
    --color-text-light: #6B7280;
    
    /* Background Colors */
    --color-bg-light: #F9FAFB;
    --color-bg-white: #FFFFFF;
    --color-border: #E5E7EB;
    
    /* Spacing */
    --spacing-xs: 5px;
    --spacing-sm: 10px;
    --spacing-md: 15px;
    --spacing-lg: 20px;
    --spacing-xl: 30px;
    --spacing-2xl: 40px;
    --spacing-3xl: 60px;
    --spacing-4xl: 80px;
    
    /* Border Radius */
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 20px;
    --radius-pill: 50px;
    
    /* Shadows */
    --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.15);
    --shadow-teal: 0 10px 30px rgba(0, 181, 173, 0.3);
}
```

---

## ✅ Brand Guidelines Checklist

### Every Page Should Have:
- [ ] Discovery teal (`#00B5AD`) prominently featured
- [ ] Discovery navy (`#002B5B`) for headings/text
- [ ] Inter font family from Google Fonts
- [ ] Logo with "Discovery" (navy) + "MELAOS" (teal)
- [ ] Consistent spacing (40px padding, 20-40px gaps)
- [ ] Border radius 20px for large elements
- [ ] Smooth transitions (0.3s ease)

### Problem/Solution Sections:
- [ ] Problem box: Red gradient background + red border
- [ ] Solution box: Teal/green gradient + teal border
- [ ] List items: White backgrounds with colored left borders
- [ ] Icons: 🚫 for problems, ✅ for solutions

### Buttons:
- [ ] Primary: Teal background, white text, 50px radius
- [ ] Secondary: White background, navy border/text
- [ ] Hover: Lift effect (translateY -3px) + shadow

### Cards:
- [ ] Light gradient backgrounds
- [ ] 2px borders (subtle teal tint)
- [ ] 20px border radius
- [ ] Hover: Lift + teal border + shadow

---

## 📞 Contact for Brand Questions

**Hilton Theunissen**  
Growth Director, ZuZa Ventures  
📧 hilton@zuzaventures.com  
📱 +27 72 900 7001  
🌐 www.zuzaventures.co.za/discoverymelaos

---

**Document Version:** 1.0  
**Last Updated:** January 8, 2026  
**Next Review:** February 1, 2026

© 2026 ZuZa Ventures. All rights reserved.  
DiscoveryMELAOS is a trademark of ZuZa Ventures.  
Discovery brand colors used with permission.
