# Task 06: Global Layout, Fonts & Theming

## Goal
Establish the visual foundation of the app, including the main shell, font optimization, and global CSS baseline.

## Steps
1.  **Fonts**:
    - Configure `next/font` for a modern sans-serif (e.g., `Inter` or `Outfit` per spec recommendations for premium feel).
    - Apply to `body` in `layout.tsx`.
2.  **Global Styles**:
    - Refine `globals.css` to use CSS variables for background, text, primary/secondary colors.
    - Implement a "Glassmorphism" utility class or variable set (background blur, translucent white) as requested for "Rich Aesthetics".
3.  **App Shell**:
    - Update `src/app/layout.tsx`.
    - Add `<header>` (Logo, Language Toggle).
    - Add `<main>` (Page content container).
    - Add `<footer>` (Ad placeholder, Links).
4.  **Responsiveness**:
    - Ensure the layout container has a `max-width` (e.g., mobile view on desktop) or works fully responsive.

## Validation
- [ ] Run app.
- [ ] Check fonts are loaded (Network tab).
- [ ] Verify "Glass" effect works on a test element.
- [ ] Verify layout structure in DOM.
