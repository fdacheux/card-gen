# Cards Forge - AI Coding Guidelines

## Project Overview
Cards Forge is a Next.js 16 application for generating custom boardgame cards. Built with React 19, TypeScript, and Tailwind CSS v4.

## Architecture
- **App Router**: Uses Next.js App Router with `app/` directory structure
- **Component Organization**: Components live in `app/components/` with feature-based subfolders (e.g., `cardsList/`)
- **State Management**: Local component state with callback props for parent-child communication
- **Data Flow**: Parent components manage state, children communicate via callback functions

## Component Patterns
- **Client Components**: Mark with `"use client"` directive for interactive components
- **Props Interface**: Define prop types inline with destructured parameters
- **Callback Pattern**: Use callback props to send data from child to parent (see `CardsNumberInput` → `CardsList`)
- **Event Handling**: Handle events directly in components, pass data up via callbacks

Example from `CardsList.tsx`:
```tsx
function handleDataFromChild(cardsNumber: number) {
  setCardsNumber(cardsNumber);
}
```

## Styling
- **Tailwind CSS v4**: Import via `@import "tailwindcss"` in `globals.css`
- **Utility Classes**: Use Tailwind utilities for all styling (e.g., `bg-blue-500 hover:bg-blue-700`)
- **Layout**: Flexbox-based layouts with `flex`, `flex-col` classes
- **Responsive**: No responsive utilities used yet; add as needed

## Development Workflow
- **Start Dev Server**: `npm run dev` (runs on http://localhost:3000)
- **Build**: `npm run build` (Next.js production build)
- **Lint**: `npm run lint` (ESLint with Next.js config)
- **TypeScript**: Strict mode enabled, incremental compilation

## Key Files
- `app/page.tsx`: Main page rendering `CardsList`
- `app/components/cardsList/CardsList.tsx`: Core component managing card generation state
- `app/components/cardsList/CardsNumberInput.tsx`: Input component with callback data flow
- `package.json`: Next.js 16, React 19, Tailwind v4 dependencies

## Conventions
- **File Naming**: PascalCase for components (e.g., `CardsList.tsx`)
- **Imports**: Relative imports within `app/` directory
- **State**: Use `useState` for local component state
- **Arrays**: Use spread syntax for array creation (e.g., `[...Array(cardsNumber)]`)

## Future Development
- Card generation logic will replace placeholder "Card {index + 1}" display
- Consider adding card templates, export functionality, and preview features</content>
<parameter name="filePath">/home/fdacheux/Dev/Apps/cards-gen/.github/copilot-instructions.md