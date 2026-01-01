# Task 07: Onboarding & User Creation

## Goal
Build the landing page where new users enter their name to start. This is the entry point of the app.

## Steps
1.  **Check User**:
    - On mount, check if user exists in IDB (via Store).
    - If yes, redirect to `/dashboard`.
2.  **Landing UI**:
    - Hero section: "Predict AFCON 2025 Knockout Stage".
    - "Get Started" call to action.
3.  **User Creation Form**:
    - Input: Username.
    - Button: "Start Predicting".
    - *Action*: Calls `createUser` -> Updates IDB -> Updates Store -> Redirects.
4.  **Styling**:
    - Use animations (fade in) for premium feel.

## Validation
- [ ] Open app in incognito (new user).
- [ ] Enter name, submit.
- [ ] Verify redirection to `/dashboard`.
- [ ] Verify user preserved in IDB after refresh.
