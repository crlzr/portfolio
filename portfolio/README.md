# Carole ZR — Portfolio

My personal portfolio: a single-page site with an introduction, selected projects, an about section, my tech stack and a way to get in touch.

Live site: _coming soon_

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com/react)
- Fonts via [Fontsource](https://fontsource.org): Inter, DM Sans, DM Serif Display

## Getting started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server                 |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |
| `npm test`        | Run the test suite                   |
| `npm run lint`    | Lint the code with ESLint            |

## Project structure

```
src/
├── App.tsx          # Page layout and section order
├── index.css        # Tailwind theme: colours, fonts, smooth scrolling
├── assets/          # Images
└── components/      # One component per section, each with a test file
```

## Design

- **Colours:** Soft Linen `#ECE1DB`, Harbor Navy `#214669`, Candy Pink `#F275A6`
- **Typography:** Inter for headlines and body text, DM Sans for small labels, DM Serif Display as an editorial accent
- **Navigation:** a sticky header with anchor links, so there's no router; the active section is highlighted while scrolling
