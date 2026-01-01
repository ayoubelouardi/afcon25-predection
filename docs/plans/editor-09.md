# Task 09: Prediction Editor Flow

## Goal
Allow users to click matches, input scores, and save the prediction.

## Steps
1.  **Editor Page**:
    - `/predict/new` or `/predict/[id]/edit`.
2.  **Interaction**:
    - Click a match node -> Opens Modal/Sheet (Mobile friendly).
    - Modal shows:
        - Team A vs Team B.
        - Number inputs for score.
        - Penalty Toggle (only if scores are tied).
3.  **Validation Logic**:
    - Prevent saving match if draw + no penalty winner.
4.  **Auto-Advance**:
    - Updating a score updates the state -> `bracket.ts` logic updates the specific downstream match node automatically.

## Validation
- [ ] Create new prediction.
- [ ] Fill R16 match.
- [ ] Verify winner appears in QF slot.
- [ ] Verify penalty logic is enforced.
