# Task 08: Bracket Visualization Component

## Goal
Create the core visual component: a tournament bracket that displays matches and connections.

## Steps
1.  **Component Structure**:
    - `src/components/bracket/Bracket.tsx`.
    - `src/components/bracket/MatchNode.tsx`.
    - `src/components/bracket/Connector.tsx` (SVG lines).
2.  **Layout Logic**:
    - CSS Grid or Flexbox to organize columns (R16 -> QF -> SF -> Final).
    - Mobile view: May need a scrollable container or "Tabs" for rounds if screen is too narrow.
    - *Decision*: "Bracket view + list view toggle" is in spec. This task focuses on the *Bracket View*.
3.  **Data Binding**:
    - Accepts `matches` (current state of prediction).
    - Visualizes "Winners" advancing (connecting lines highlight).

## Validation
- [ ] Render bracket with dummy data.
- [ ] Verify structure aligns (16 nodes -> 8 -> 4 -> 2 -> 1).
- [ ] Check mobile scrolling behavior.
