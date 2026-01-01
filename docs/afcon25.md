# AFCON 2025 Prediction Web App – Software Specification

## 1. Overview
A mobile‑first, offline‑first web application that allows users to create, lock, and share predictions for the **AFCON 2025 knockout stage**. The app is fully frontend‑only, with all user data stored locally in the browser. Predictions can be shared via immutable, encoded URLs in read‑only mode.

---

## 2. Goals
- Allow users to create **multiple knockout‑stage predictions**
- Ensure predictions are **lockable and immutable once completed**
- Enable **URL‑based sharing** without backend storage
- Provide a **clean, mobile‑first UX** with bracket visualization
- Work fully **offline** (PWA)

---

## 3. Non‑Goals (v1)
- No backend or user accounts
- No prediction scoring or leaderboards
- No real‑money betting features

---

## 4. User Model
- User exists **per browser only**
- Username:
  - Plain text
  - Editable at any time
- New browser / incognito = new user

### User Data (Local)
```ts
User {
  username: string
  language: 'en' | 'ar'
  createdAt: number
}
```

---

## 5. Prediction Rules

### Matches Covered
- All AFCON 2025 **knockout matches**:
  - Round of 16
  - Quarterfinals
  - Semifinals
  - Final
  - 3rd place match

### Match Prediction Logic
- User predicts:
  - Full match score (90 + extra time)
  - If draw → must select **penalty winner** (binary choice)
- Winners **auto‑advance** to next rounds

### Prediction Lifecycle
- A prediction is **editable** until:
  - All matches are filled
  - User clicks **Lock Prediction**
- Once locked:
  - ❌ No edits allowed
  - ✅ Can be shared
  - ✅ Can be duplicated
  - ✅ Can be deleted

---

## 6. Prediction Data Model

```ts
Prediction {
  id: string // UUID
  title: string
  createdAt: number
  lockedAt?: number
  isLocked: boolean
  matches: {
    matchId: string
    homeScore: number
    awayScore: number
    penaltyWinner?: 'HOME' | 'AWAY'
  }[]
}
```

---

## 7. Match Data
- Match data is **hardcoded** in the app
- Includes:
  - Teams
  - Flags
  - Match date & time
  - Round
- Real‑life played matches are **visually highlighted**

---

## 8. Sharing & Read‑Only Mode

### Shared URL
- Predictions are shared via **long, encoded URLs**
- URL contains:
  - Prediction data
  - Username
  - Metadata
- URLs are **immutable**

Example:
```
/share#<base64‑encoded‑json>
```

### Read‑Only Rules
- Shared predictions:
  - Are **view‑only**
  - Cannot be edited or imported
  - Do not interact with IndexedDB

---

## 9. Storage
- All user and prediction data stored in **IndexedDB**
- No server persistence
- User can:
  - Export predictions as JSON
  - Import predictions from JSON

---

## 10. UX / UI Requirements

### General
- **Mobile‑first**, responsive design
- Works well on desktop
- Single‑flow navigation

### Views
- Intro / onboarding page
- Predictions list
- Prediction editor
- Prediction viewer (read‑only)

### Features
- Bracket view + list view toggle
- Score selectors for matches
- Auto‑advancing bracket visualization
- Confetti animation on prediction lock 🎉
- Flag icons for all teams

---

## 11. Ads
- Small **sticky bottom banner**
- Static placeholder (v1)
- Visible on all pages (including shared views)

---

## 12. PWA
- Installable
- Offline‑ready
- App manifest and service worker included

---

## 13. Internationalization
- Supported languages:
  - English (LTR)
  - Arabic (RTL)
- Full RTL layout for Arabic

---

## 14. SEO & Sharing
- Open Graph metadata for shared links
- Preview includes:
  - Username
  - Tournament context

---

## 15. Legal & Disclaimer
- Display disclaimer stating:
  - App is for entertainment only
  - No betting or gambling
  - Betting is **haram according to Islamic law**

---

## 16. Tech Stack
- Framework: **Next.js (App Router)**
- Storage: **IndexedDB**
- State: Lightweight client state (Zustand or equivalent)
- Hosting: Static hosting (Vercel / Netlify)

---

## 17. Success Criteria
- Users can create, lock, and share predictions without data loss
- Shared links always render correctly in read‑only mode
- App works offline and feels native on mobile
- UX is intuitive with no onboarding confusion

