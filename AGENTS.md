# AGENTS.md

This file contains project-specific guidelines for agentic coding assistants working in this repository.

## Build & Development Commands

```bash
# Start development server (runs on port 3000)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Clean build artifacts
npm run clean

# Type checking / linting (TypeScript compiler check, no output)
npm run lint
```

**Note**: This project does not currently have a test framework configured. When adding tests, install Vitest (Vite's recommended testing framework) or Jest with appropriate React testing utilities.

## Project Overview

This is a React + TypeScript + Vite application for a medical imaging AI competition website. It features a modern, animated interface with glassmorphism effects and scroll-based animations.

**Tech Stack:**
- React 19 with TypeScript 5.8
- Vite 6.2 (build tool and dev server)
- Tailwind CSS 4.1 (styling)
- Motion (Framer Motion alternative for animations)
- Lucide React (icons)

## Code Style Guidelines

### Imports

- Group imports in this order: React imports → Third-party libraries → Local components
- Use named exports from libraries where available
- Import icons individually from lucide-react: `import { Search, Globe } from 'lucide-react'`
- Import motion components: `import { motion } from 'motion/react'`

```typescript
// ✅ Good
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';
import Navbar from './components/Navbar';

// ❌ Avoid
import React from 'react';
import * as Icons from 'lucide-react';
```

### Component Structure

- Use functional components with hooks
- Default export components: `export default function ComponentName()`
- Define constants inside component files using UPPERCASE_SNAKE_CASE for data arrays
- Type props inline for simple objects, define interfaces for complex props

```typescript
// ✅ Good
export default function Hero() {
  const HERO_DATA = [
    { title: 'Title', description: 'Description' }
  ];

  return <div>...</div>;
}

// ❌ Avoid - mixing concerns
const heroData = [...] // At top level
export default function Hero() { ... }
```

### TypeScript Configuration

- Target: ES2022
- Module resolution: bundler
- JSX: react-jsx
- Path alias: `@/*` → root directory
- Strict mode enabled
- Type checking: `npm run lint` (runs `tsc --noEmit`)

Use `any` sparingly - prefer proper types or unknown.

### Styling with Tailwind CSS

- Use utility classes exclusively
- Design tokens: primary colors in blue-400/500/600, secondary in cyan-300/400, neutrals in slate-900/600/50
- Glassmorphism: `backdrop-blur-md`, `bg-white/20`, border with transparency
- Gradients: `bg-gradient-to-r`, `text-transparent bg-clip-text`
- Custom animations defined in `src/index.css` under `@layer utilities`
- Mobile-first: base classes for mobile, `md:`, `lg:` prefixes for larger screens

Common patterns:
- Cards: `bg-white rounded-xl shadow-lg border border-slate-100`
- Buttons: `bg-blue-600 hover:bg-blue-700 transition px-6 py-3`
- Text gradients: `text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300`

### Naming Conventions

- Components: PascalCase (e.g., `Navbar`, `HeroSection`)
- Variables & functions: camelCase (e.g., `handleScroll`, `isActive`)
- Constants: UPPERCASE_SNAKE_CASE (e.g., `TRACKS_DATA`, `API_URL`)
- React hooks: camelCase starting with `use` (e.g., `useMousePosition`)
- Event handlers: `handle` + event name (e.g., `handleClick`, `handleSubmit`)
- CSS classes: kebab-case via Tailwind utilities (don't write custom CSS class names)

### Error Handling

- Use optional chaining for nested object access: `user?.profile?.name`
- Clean up event listeners and timers in useEffect return
- Use null assertions (!) only when you're certain the value exists (e.g., root element)
- Handle async operations with try/catch when appropriate

```typescript
// ✅ Good
useEffect(() => {
  const handleResize = () => { ... };
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// ❌ Avoid - no cleanup
useEffect(() => {
  window.addEventListener('resize', handleResize);
}, []);
```

### File Organization

- `src/main.tsx` - Application entry point
- `src/App.tsx` - Main application component
- `src/components/` - Reusable components (one per file)
- `src/index.css` - Global styles and Tailwind imports
- Component files match component name: `Navbar.tsx` → `Navbar` component

### Animation with Motion

Use motion components for animations:
- Simple transitions: `<motion.div transition={{ duration: 0.3 }} />`
- Scroll animations: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}`
- Scroll-linked: `useScroll`, `useTransform`, `useMotionValueEvent`
- Spring animations: `transition={{ type: 'spring', stiffness: 300, damping: 30 }}`

### State Management

- Use React hooks for local state: `useState`, `useReducer`
- Lift state to parent when shared between siblings
- Use refs for DOM references: `useRef<HTMLDivElement>(null)`
- Clean up side effects in useEffect returns

### Environment Variables

- Define in `.env.local` (gitignored)
- `.env.example` shows required variables: `GEMINI_API_KEY`, `APP_URL`
- Accessed via `import.meta.env.VARIABLE_NAME` or via Vite's define in vite.config.ts
- Never commit actual secrets to the repository

### Accessibility

- Use semantic HTML elements (`nav`, `section`, `footer`, `button`)
- Add aria-labels to icon-only buttons
- Ensure sufficient color contrast
- Keyboard navigation support for interactive elements

### Performance

- Lazy load components when needed
- Use `useMemo` and `useCallback` for expensive computations
- Optimize images with appropriate formats
- Consider code splitting for large applications

### Before Submitting Changes

1. Run `npm run lint` to ensure TypeScript types are correct
2. Test changes by running `npm run dev` and verifying in browser
3. Check console for errors or warnings
4. Verify responsive design on mobile and desktop
5. Ensure animations are smooth and performant

## Testing (When Adding)

When adding tests, prefer Vitest (Vite-native):
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

Create test files alongside components or in `__tests__` directories: `ComponentName.test.tsx`

Run all tests: `npm run test`  
Run single test: `npm run test ComponentName.test.tsx` (needs script setup in package.json)

## Notes for AI Agents

- This is a medical imaging competition site - maintain professional, clean aesthetic
- Glassmorphism and subtle animations are key design patterns
- Content is in Chinese - maintain language consistency
- Images use picsum.photos for placeholders - replace with actual assets
- Video background is a sample - update with real promotional video
- No test framework currently exists - add one before implementing automated tests
