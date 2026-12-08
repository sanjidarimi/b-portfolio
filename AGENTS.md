# Frontend Development Rules

## Tech Stack

- React + TypeScript
- Tailwind CSS (mandatory)
- shadcn/ui (mandatory)
- Lucide React icons

## Core Rules

1. Always use Tailwind CSS for styling. Avoid inline styles and separate CSS unless necessary.
2. Always prioritize shadcn/ui components over custom components.
3. Build fully responsive layouts (mobile-first) for mobile, tablet, and desktop.
4. Support both Light and Dark themes using semantic theme tokens. Never hardcode colors.
5. Follow clean, reusable, modular component architecture.
6. Use TypeScript strictly. Avoid `any`.
7. Keep UI consistent with existing design patterns and project structure.
8. Use proper spacing, typography, accessibility, and visual hierarchy.
9. Avoid unnecessary animations, dependencies, and overengineering.
10. Never break existing functionality.

## Design Standards

- Modern, clean, professional UI.
- Consistent spacing, radius, shadows, and typography.
- Use shadcn/ui design tokens and CSS variables.
- Handle loading, empty, error, and success states.
- Ensure responsive tables, forms, dialogs, and navigation.

## Development Workflow

- Inspect existing project structure before making changes.
- Reuse existing components and utilities.
- Write production-ready, maintainable code.
- Verify TypeScript errors and build issues after changes.
- Do not introduce unnecessary packages.
- Do not try to take screenshort or open browser.

**Important:** Apply these rules automatically to every task. Do not wait for the user to repeat them.
