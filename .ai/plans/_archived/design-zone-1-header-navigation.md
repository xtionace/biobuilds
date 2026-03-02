# Design Zone 1: Header & Navigation — Implementation Plan

## Summary

Refine the header to achieve Linear-level polish with Airbnb warmth. Focus on spacing, typography precision, dark mode quality, mobile menu warmth, and micro-interactions.

## Already Applied (during feedback)

- **Underline transition**: Changed from conditional render to always-present span with `transition-all duration-300 ease-in-out` + `scale-x` / `opacity` animation
- **Mobile sheet padding**: Added `px-4` to mobile nav container so Courses button doesn't touch sheet edges

## Changes to Implement

### 1. Header bar refinement (Linear-level polish)
**File**: `src/components/layout/Header.tsx`
- Remove hard `border-b` — replace with a subtle shadow or no separator when at top, adding a faint border only on scroll (or keep a very subtle one)
- Increase header height slightly from `h-16` (64px) to `h-14` on mobile / `h-16` on desktop — actually keep `h-16` but add more breathing room via wider `gap-8` between nav links
- Widen desktop nav gap from `gap-6` (24px) to `gap-8` (32px) for more air

### 2. Desktop nav link hover micro-interaction
**File**: `src/components/layout/Header.tsx`
- Add `transition-colors duration-200` (already has `transition-colors`, ensure timing)
- Add subtle hover underline that appears on hover for non-active items (scale from center, lighter opacity than active)

### 3. "Courses" CTA button refinement
**File**: `src/components/layout/Header.tsx`
- Desktop: Switch from filled `default` variant to `outline` style for a lighter, more refined feel — or keep filled but make it smaller/tighter
- When on `/learn` routes: Switch to a filled/active appearance to indicate current page

### 4. Dark mode header improvements
**File**: `src/components/layout/Header.tsx`
- Replace `border-b` with `border-b border-border/50` for subtler separation in both modes
- The `bg-background/80 backdrop-blur-lg` works well — keep it

### 5. Mobile menu polish
**File**: `src/components/layout/Header.tsx`
- Add active state indicator for current nav item in mobile menu (left border accent or background highlight)
- Add a subtle separator between nav links group and the Theme/Courses section
- Make the Theme toggle row feel more intentional

### 6. Logo mark size increase
**File**: `src/components/Logo.tsx`
- Bump SVG from 22x22 to 26x26 for better presence alongside the wordmark

### 7. Theme toggle icon size
**File**: `src/components/ThemeToggle.tsx`
- Increase icon from `size-4` (16px) to `size-[18px]` for better visibility

## Validation

1. `pnpm build` — no TypeScript or build errors
2. Visual check at desktop 1440px light + dark
3. Visual check at mobile 375px light + dark
4. Scroll-spy still works correctly
5. Mobile menu opens/closes properly
6. All nav links navigate correctly
7. Keyboard accessibility preserved (tab, focus rings)
