# Task 05: State Management (Zustand)

## Goal
Implement the client-side state management using Zustand to handle user session and prediction editing sessions.

## Steps
1.  **Install Library**:
    - `npm install zustand`
2.  **User Store**:
    - Create `src/store/useUserStore.ts`.
    - State: `user: User | null`, `isLoading: boolean`.
    - Actions: `loadUser()`, `setUser(user)`.
    - *Note*: `loadUser` interacts with `IndexedDB` repository.
3.  **Prediction Store (Editor)**:
    - Create `src/store/useEditorStore.ts`.
    - State: `currentPrediction: Prediction | null`, `isDirty: boolean`.
    - Actions: `init(prediction)`, `updateMatch(matchId, score)`, `lock()`, `reset()`.

## Validation
- [ ] Create a temporary testing component that reads/writes to stores.
- [ ] Verify state updates in React DevTools components (or console logs).
