# eMerchantLK UI Design System (`design.md`)

> **Source of Truth:** This file lives outside all four repositories (`emerchant-lk-receipt-portal`, `emerchant-lk-web-client`, `emerchant-lk-mobile-client`, `bank-slip-ocr`) and is the canonical reference for all UI decisions, design tokens, layout rules, and component patterns across the eMerchantLK platform.

---

## 1. Design Philosophy

- **Stripe-Inspired Financial Clarity:** Clean surfaces, crisp `1px` cool-slate borders, restrained layered shadows, and generous whitespace. Every screen should feel calm, trustworthy, and effortless to scan.
- **Mobile-First for Buyers (`emerchant-lk-receipt-portal`):** Buyers typically open payment links from WhatsApp, Instagram, or SMS on mobile phones (`360px–430px` viewports). Every buyer-facing flow is designed for one-handed mobile ergonomics first, then centered cleanly on desktop.
- **Eye-Friendly Bluish Theme:** Soft, low-glare cool mist canvases paired with deep slate-navy ink and calm cobalt-blue accents—built to reduce eye strain without sacrificing WCAG AA contrast.
- **Progressive Disclosure:** Show only what is needed for the current step (`Pay by Bank Transfer` → `Upload Slip` → `Verifying` → `Verified / Review`).

---

## 2. Color System (Eye-Friendly Bluish Theme)

### 2.1 Surface & Canvas Tokens
Avoid harsh pure-white backgrounds for full-page canvases; use cool, eye-friendly blue-tinted neutrals.

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F7FB` | Primary page background (cool mist blue-slate) |
| `--bg-surface` | `#FFFFFF` | Elevated cards, checkout sheets, modals |
| `--bg-surface-subtle` | `#F8FAFC` | Nested summary boxes, table headers, input backgrounds |
| `--bg-accent-soft` | `#EFF6FF` | Highlighted info banners, bank detail box, hover tints |
| `--bg-accent-muted` | `#DBEAFE` | Progress bar tracks, subtle pill backgrounds |

### 2.2 Ink & Typography Tokens
Never use pure `#000000`. Use deep navy-slate tones for comfortable reading.

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#0A2540` | Headings, LKR totals, primary labels (Stripe-style navy ink) |
| `--text-secondary` | `#425466` | Body copy, descriptions, secondary values |
| `--text-muted` | `#697386` | Captions, helper text, timestamps, placeholders |
| `--text-on-brand` | `#FFFFFF` | Text/icons on primary blue buttons |

### 2.3 Brand & Interactive Blue Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--brand-primary` | `#2563EB` | Primary CTAs, active step indicators, progress fill, focus rings |
| `--brand-hover` | `#1D4ED8` | Primary button hover state |
| `--brand-active` | `#1E40AF` | Primary button pressed state |
| `--brand-link` | `#1D4ED8` | Inline links and secondary text actions |

### 2.4 Border & Divider Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--border-subtle` | `#E2E8F0` | Card hairlines, section dividers |
| `--border-cool` | `#DCE5F2` | Bluish-tinted borders for bank cards and dropzones |
| `--border-focus` | `#2563EB` | `2px solid` focus-visible outline (`outline-offset: 2px`) |

### 2.5 Semantic Status Tokens

| State | Text / Icon | Background | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Success / Verified** | `#059669` | `#ECFDF5` | `#A7F3D0` | Payment verified, copy confirmation |
| **Warning / Hold** | `#D97706` | `#FFFBEB` | `#FDE68A` | Stock-hold timer, manual review / pending |
| **Danger / Rejected** | `#DC2626` | `#FEF2F2` | `#FECACA` | Rejected slip, expired hold, upload error |
| **Info / Processing** | `#1D4ED8` | `#EFF6FF` | `#BFDBFE` | OCR scanning, status updates |

### 2.6 CSS Custom Properties Reference
```css
:root {
  color-scheme: light;

  --bg-canvas: #f4f7fb;
  --bg-surface: #ffffff;
  --bg-surface-subtle: #f8fafc;
  --bg-accent-soft: #eff6ff;
  --bg-accent-muted: #dbeafe;

  --text-primary: #0a2540;
  --text-secondary: #425466;
  --text-muted: #697386;

  --brand-primary: #2563eb;
  --brand-hover: #1d4ed8;
  --brand-active: #1e40af;

  --border-subtle: #e2e8f0;
  --border-cool: #dce5f2;
  --shadow-card: 0 1px 2px rgba(10, 37, 64, 0.05), 0 6px 16px rgba(10, 37, 64, 0.04);
}
```

---

## 3. Typography & Numeric Rules

- **Primary Sans Font:** `Inter`, `Geist`, `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` with `antialiased` font smoothing.
- **Monospace Font:** `JetBrains Mono`, `Geist Mono`, `ui-monospace, SFMono-Regular, Menlo, monospace` for bank account numbers, Order IDs, and transaction references.
- **Tabular Numerals (`tabular-nums`):** Mandatory on **all** currency amounts (`LKR 12,500.00`), stock-hold countdowns (`14:59`), risk scores, and bank account numbers so digits never jitter during updates.
- **Mobile Input Floor:** All `<input>`, `<select>`, and `<textarea>` elements must use `font-size: max(1rem, 1em)` (`>= 16px`) to prevent automatic viewport zooming on iOS Safari.

### Type Scale
- **Checkout Amount Hero:** `1.75rem–2rem` (`28px–32px`), `font-weight: 700`, `letter-spacing: -0.025em`, `tabular-nums`.
- **Card / Section Title:** `1.125rem` (`18px`), `font-weight: 600`, `letter-spacing: -0.01em`.
- **Body / Row Value:** `0.9375rem–1rem` (`15px–16px`), `line-height: 1.5`.
- **Label / Helper / Micro:** `0.75rem–0.8125rem` (`12px–13px`), `font-weight: 500`.

---

## 4. Mobile-First Layout, Spacing & Elevation

### 4.1 Breakpoints & Container Widths
- **Base (Mobile-First):** `360px–639px` — Full-width stacked layout with `16px` (`1rem`) horizontal page padding and `12px–16px` vertical gaps between cards.
- **Buyer Checkout Container (`emerchant-lk-receipt-portal`):** Centered single-column container, `max-width: 480px` (`max-w-lg`) on tablet/desktop so the experience remains focused and scannable.
- **Merchant Dashboard (`emerchant-lk-web-client`):** Responsive container (`max-w-6xl` / `1152px+`) with mobile-stacked table cards (`@container (width < 640px)`) and sticky desktop headers.

### 4.2 Touch Targets & Ergonomics
- **Minimum Touch Target:** `44px × 44px` (`min-h-11 min-w-11`) for all interactive buttons, accordions, and copy triggers.
- **Primary CTAs:** `48px` (`h-12`) full-width on mobile (`w-full`) with `12px` border radius.
- **Safe Area Support:** Respect `env(safe-area-inset-bottom)` on fixed/bottom mobile elements.

### 4.3 Radius & Shadow Scale
- **Main Checkout Sheet / Cards:** `16px` (`rounded-2xl`), `1px solid var(--border-subtle)`, `--shadow-card`.
- **Inner Info Boxes / Dropzone / Inputs:** `12px` (`rounded-xl`), `1px solid var(--border-cool)`.
- **Status Badges & Progress Bars:** `9999px` (`rounded-full`).

---

## 5. Buyer Portal UI Patterns (`emerchant-lk-receipt-portal`)

1. **Top Trust Header:**
   - Displays Merchant Name, Order ID badge, and live Stock-Hold Countdown pill (`tabular-nums`, amber when `< 5:00`, red when `Expired`).
2. **Amount & Order Summary Card:**
   - Prominent `LKR` total at the top.
   - Collapsible `<details>` order-items accordion (smoothly animated when `prefers-reduced-motion: no-preference`).
3. **Bank Transfer Details Card:**
   - Soft bluish surface (`#EFF6FF`) with `#DCE5F2` border.
   - Bank Name, Account Holder, and Monospace Account Number paired with a one-tap **Copy** button (`44px+` target) that gives immediate green `"Copied"` feedback.
4. **Receipt Upload Dropzone (`UploadState`):**
   - Clear dashed `#93C5FD` / `#DCE5F2` border, camera/gallery friendly on mobile, supporting **JPEG, PNG, WEBP, and PDF** (converted client-side via `pdfToImage.ts`, max `10 MB`).
   - Keyboard-accessible (`focus-visible` ring on `.dropzone-label:has(input:focus-visible)`).
5. **Processing & Verification States (`ProcessingState`, `VerifiedState`):**
   - `ProcessingState`: Smooth `#2563EB` progress bar on `#DBEAFE` track with clear status text (e.g., scanning receipt, verifying bank details).
   - `VerifiedState`: Clear semantic status card (`VERIFIED`, `PROCESSING` / manual review, or `REJECTED` with retry option) showing extracted bank, amount, and reference.

---

## 6. Accessibility & Motion Standards

- **Contrast:** Minimum `4.5:1` for normal text and `3:1` for large text and UI boundaries.
- **Focus Indicators:** Visible `2px solid #2563EB` outline with `2px` offset on all focusable elements (`:focus-visible`).
- **Screen Readers:** Use `.visually-hidden` for hidden file inputs and status announcements (`aria-live="polite"` for upload/OCR progress and copy feedback).
- **Reduced Motion:** Always honor `@media (prefers-reduced-motion: reduce)` by disabling or minimizing animations (progress bars, accordion chevrons, transitions).

---

## 7. Cross-Repository Governance

| Repository | Application of `design.md` |
| :--- | :--- |
| **`emerchant-lk-receipt-portal`** | **Primary target.** Mobile-first buyer checkout, upload states, and bluish Stripe-inspired tokens. |
| **`emerchant-lk-web-client`** | Shares the same bluish palette, `tabular-nums`, focus rings, and semantic status badges across `MerchantDashboard` and `ReceiptInspector`. |
| **`emerchant-lk-mobile-client`** | Must adopt these exact color tokens, spacing scale, typography hierarchy, and status semantics when scaffolded. |
| **`bank-slip-ocr`** | Backend only; risk levels (`accept`, `manual_review`, `escalate`) map directly to the Semantic Status Tokens in Section 2.5. |

> **Rule:** Any new UI color, radius, typography scale, or buyer-flow pattern must be documented in this `design.md` before or alongside implementation in any repository.
