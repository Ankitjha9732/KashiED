# AGENTS.md: KashiED

Read this file first, then the files in `docs/`.

## What we are building
**KashiED**: a MERN educational platform. We are building the **frontend only** right now.

Audiences:
- **Students**: (a) want to study an international curriculum (IGCSE or IB), (b) want to upskill (AI & ML, finance, entrepreneurship, public speaking, more).
- **Schools** (Indian schools): want hands-on skill workshops and help onboarding IB or IGCSE.

## Hard rules
1. Frontend only. No backend code, no auth, no real API calls. Use mock data from `src/data/`.
2. Use ONLY the theme tokens in `docs/THEME.md`. No random colors.
3. Bright accents (azure, cyan) only for buttons, selected states, progress indicators.
4. Keep components small and reusable. Keep all copy/data in `src/data/`.
5. Use UI components from https://21st.dev and https://reactbits.dev, recolored to the theme.
6. Forms use React Hook Form with validation and a success state; `console.log` the payload for now.
7. Responsive (mobile / tablet / desktop), accessible (semantic HTML, focus-visible, alt text).
8. Work in the order in `docs/STEPS.md`. Stop after each step and summarize.

## Feel
Clean, professional, airy, academic. Generous spacing, rounded cards, subtle borders.

## Stack
Vite + React (JS), React Router, Tailwind CSS, Framer Motion, React Hook Form.
