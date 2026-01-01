# AFCON 2025 Prediction Web App - Master Plan

This document serves as the central hub for the development of the AFCON 2025 Prediction Web App. It tracks the progress of all atomic tasks and visualizes their dependencies.

## Project Overview
- **Goal**: Build a mobile-first, offline-first web app for AFCON 2025 knockout predictions.
- **Tech Stack**: Next.js (App Router), IndexedDB, Zustand, Vanilla CSS.
- **Key Features**: Local storage, URL sharing (no backend), PWA support, I18n (English/Arabic).

## Progression Roadmap

### Phase 1: Foundation
- [x] **[setup-01]** Project Initialization & CSS Setup ([View Plan](./setup-01.md))
- [x] **[types-02]** Type Definitions & Data Structures ([View Plan](./types-02.md))
- [ ] **[data-03]** Static Match Data & Assets ([View Plan](./data-03.md))

### Phase 2: Core Logic (Data Layer)
- [ ] **[db-04]** IndexedDB Implementation ([View Plan](./db-04.md))
- [ ] **[state-05]** State Management (Zustand) ([View Plan](./state-05.md))

### Phase 3: UI Implementation
- [ ] **[layout-06]** Global Layout, Fonts & Theming ([View Plan](./layout-06.md))
- [ ] **[home-07]** Onboarding & User Creation ([View Plan](./home-07.md))
- [ ] **[bracket-08]** Bracket Visualization Component ([View Plan](./bracket-08.md))
- [ ] **[editor-09]** Prediction Editor Flow ([View Plan](./editor-09.md))
- [ ] **[dashboard-10]** Prediction Dashboard ([View Plan](./dashboard-10.md))

### Phase 4: Critical Features
- [ ] **[sharing-11]** URL Encoding/Decoding (Share Logic) ([View Plan](./sharing-11.md))
- [ ] **[read-12]** Read-Only Prediction View ([View Plan](./read-12.md))
- [ ] **[pwa-13]** PWA Configuration ([View Plan](./pwa-13.md))
- [ ] **[i18n-14]** Internationalization (RTL/Arabic) ([View Plan](./i18n-14.md))

### Phase 5: Polish & Finalize
- [ ] **[legal-15]** Legal, Ads & SEO ([View Plan](./legal-15.md))
- [ ] **[verify-16]** Final Verification & Build ([View Plan](./verify-16.md))

## Dependency Graph

```mermaid
graph TD
    %% Nodes
    T01[01 Setup]
    T02[02 Types]
    T03[03 Data]
    T04[04 IndexedDB]
    T05[05 State]
    T06[06 Layout]
    T07[07 Home/User]
    T08[08 Bracket UI]
    T09[09 Editor]
    T10[10 Dashboard]
    T11[11 Sharing Logic]
    T12[12 Read View]
    T13[13 PWA]
    T14[14 I18n]
    T15[15 Legal/Ads]
    T16[16 Verify]

    %% Edges
    T01 --> T02
    T01 --> T06
    T02 --> T03
    T02 --> T04
    T02 --> T05
    T03 --> T05
    T04 --> T05
    T06 --> T07
    T05 --> T07
    T05 --> T08
    T05 --> T09
    T05 --> T10
    T07 --> T10
    T08 --> T09
    T09 --> T10
    T02 --> T11
    T06 --> T12
    T11 --> T12
    T01 --> T13
    T06 --> T14
    T06 --> T15
    T07 --> T16
    T10 --> T16
    T12 --> T16
    T13 --> T16
    T14 --> T16
```

## Global Validation Strategy
- Each task includes specific validation steps.
- **Mobile responsiveness** must be checked at every UI step.
- **Offline capability** must be preserved (no external API calls).
