# Task 12: Read-Only Prediction View

## Goal
The page that renders when a user opens a shared link.

## Steps
1.  **Route**: `/share/page.tsx` (or handle hash in client component).
    - *Note*: Hash-based sharing avoids server routing issues, but Next.js App Router query params are easier. Spec example: `/share#<base64>`. I will parse the hash on mount.
2.  **Logic**:
    - `useEffect` -> read `window.location.hash`.
    - Decode -> Set local state `viewPrediction`.
3.  **UI**:
    - Reuse `Bracket` component (read-only mode).
    - Banner: "Prediction by [Username]".
    - "Create Your Own" CTA button for visitors.
    - Disclaimer (Ads/Legal).

## Validation
- [ ] Generate a share link from Task 10.
- [ ] Open in new incognito window.
- [ ] Verify bracket renders correctly.
- [ ] Verify "Create Your Own" links to home.
