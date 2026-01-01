# Task 13: PWA Configuration

## Goal
Make the app installable and capable of working offline.

## Steps
1.  **Dependencies**:
    - `npm install @ducanh2912/next-pwa` (or equivalent current maintained PWA plugin).
2.  **Manifest**:
    - Create `manifest.json`.
    - Icons (Project requires generating/adding icons to `public`).
    - Name: "AFCON 25 Predictor".
3.  **Service Worker**:
    - Configure `next.config.js` to enable PWA.
    - Strategy: Cache-first for assets, Network-first (or Stale-while-revalidate) for ... actually, all data is local. We just need the app shell cached.

## Validation
- [ ] Build production version.
- [ ] Run local server.
- [ ] Chrome DevTools > Application > Manifest (Verify loads).
- [ ] Service Workers (Verify active).
- [ ] Go Offline (Network tab). Refresh. App supports it.
