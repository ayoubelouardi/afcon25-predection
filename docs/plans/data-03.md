# Task 03: Static Match Data & Assets

## Goal
Populate the application with the hardcoded schedule and team data for AFCON 2025 Knockout Stage.

## Steps
1.  **Asset Gathering**:
    - Create `public/flags/` (or use CDN/emoji for flags if keeping it ultra-light, but spec suggests "Flag icons"). *Self-correction: Use local SVGs or optimized images for offline support.*
    - *Decision*: Will use emoji flags v1 for speed, or a sprite sheet if provided. I will assume standard ISO country codes and use a helper to render emoji flags or generic placeholders for now.
2.  **Create Match Database**:
    - Create `src/data/teams.ts`: Map of team codes to names/metadata.
    - Create `src/data/matches.ts`: Array of `Match` objects covering R16 to Final.
    - Ensure logical IDs (e.g., `R16-1`, `QF-1` depends on `R16-1` winner, etc. - actually, for a prediction bracket, the match *slots* are fixed, but the teams specifically in QF depend on previous results. The "Match" data usually defines the *structure* of the tournament).
3.  **Bracket Logic Helper**:
    - Create `src/utils/bracket.ts`.
    - Function `getNextRoundMatches(currentPredictions)`: Logic to determine who plays in QF based on R16 winners.

## Validation
- [ ] Verify `matches.ts` exports the full list of necessary slots.
- [ ] `bracket.ts` logic correctly advances a winner (unit test or manual console check).
