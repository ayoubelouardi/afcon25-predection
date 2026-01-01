# Task 02: Type Definitions & Data Structures

## Goal
Define the core TypeScript interfaces that will drive the application's data flow. This ensures type safety across the database, state, and UI.

## Steps
1.  **Create Domain Types**:
    - Create `src/types/index.ts`.
2.  **Define `User`**:
    - `username`, `language`, `createdAt`.
3.  **Define `Match`**:
    - `id`, `homeTeam` (code, name, flag), `awayTeam`, `date`, `round` (R16, QF, SF, 3RD, FINAL), `status`.
4.  **Define `Prediction`**:
    - `id`, `userId`, `name`, `matches` (map of matchId -> score/penalty), `isLocked`, `createdAt`.
    - `MatchPrediction` interface: `homeScore`, `awayScore`, `penaltyWinner`.

## Validation
- [ ] `npm run build` (or `tsc --noEmit`) passes with no errors.
- [ ] Types are exported and usable.
