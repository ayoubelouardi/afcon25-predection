# Task 10: Prediction Dashboard

## Goal
A user-facing dashboard to view all created predictions and their status.

## Steps
1.  **Route**: `/dashboard` (Protected, redirects to home if no user).
2.  **UI Components**:
    - Header: "Welcome, [Username]".
    - "Create New Prediction" card.
    - List of existing predictions:
        - Title, Last Edited, "Locked"/"Draft" badge.
        - Actions: Edit (if draft), View/Share (if locked), Delete.
3.  **Locking Mechanism**:
    - Button to "Lock" a prediction.
    - Confirmation dialog: "No edits allowed after this!"
    - Triggers confetti animation on success.

## Validation
- [ ] Create multiple predictions.
- [ ] Verify list updates.
- [ ] Test Delete action.
- [ ] Test Lock action (state change verified).
