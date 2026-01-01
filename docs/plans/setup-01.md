# Task 01: Project Initialization & CSS Setup

## Goal
Initialize the Next.js project with a focus on a "Vanilla CSS" architecture and clean project structure. Ensure the dev environment is ready.

## Steps
1.  **Initialize Next.js**:
    - Run `npx create-next-app@latest . --typescript --eslint --no-tailwind --src-dir --import-alias '@/*'`
    - Select **No** for Tailwind CSS (per user requirement for "Vanilla CSS").
    - Select **Yes** for App Router.
2.  **Clean Up**:
    - Remove default `page.tsx` content.
    - Remove default `globals.css` styles (keep only resets).
3.  **Setup Design Variables**:
    - Create `src/styles/variables.css` for CSS variables (colors, spacing, typography).
    - Define the color palette (Vibrant AFCON theme: Greens, Reds, Golds, plus Dark Mode bases).
    - Import `variables.css` in `globals.css`.
4.  **Install Essential Dev Tools**:
    - `npm install -D prettier` and configure `.prettierrc`.

## Validation
- [ ] Run `npm run dev` and verify the server starts without errors.
- [ ] Verify `globals.css` is loaded and CSS variables are accessible (inspect element in browser).
- [ ] Check that no Tailwind directives exist in the project.
