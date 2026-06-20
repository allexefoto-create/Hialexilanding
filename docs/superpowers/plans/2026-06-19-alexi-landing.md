# Alexi Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Собрать адаптивный одностраничный лендинг на React + Vite, визуально близкий к референсу, с анимациями и темной арт-дирекцией.

**Architecture:** Приложение будет состоять из одной страницы, собранной из независимых секций-компонентов и общего слоя дизайн-токенов. Контент секций вынесем в локальные массивы данных, а анимации реализуем через CSS и небольшие React-хуки для reveal/parallax поведения.

**Tech Stack:** React, Vite, TypeScript, CSS, Vitest, Testing Library

---

## File Structure

- Create: `package.json` - зависимости и скрипты проекта
- Create: `tsconfig.json` - настройки TypeScript
- Create: `tsconfig.node.json` - настройки TypeScript для Vite
- Create: `vite.config.ts` - конфиг Vite и Vitest
- Create: `index.html` - HTML shell
- Create: `src/main.tsx` - точка входа React
- Create: `src/App.tsx` - композиция страницы
- Create: `src/styles/global.css` - глобальные стили и tokens
- Create: `src/styles/animations.css` - motion и reveal-эффекты
- Create: `src/data/content.ts` - контент секций
- Create: `src/components/Header.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/SelectedWorksStrip.tsx`
- Create: `src/components/AboutSection.tsx`
- Create: `src/components/ServicesSection.tsx`
- Create: `src/components/FeaturedProjects.tsx`
- Create: `src/components/MotionSnapshots.tsx`
- Create: `src/components/SectionLabel.tsx` - переиспользуемая мини-метка секции
- Create: `src/hooks/useReveal.ts` - scroll reveal hook
- Create: `src/hooks/useParallax.ts` - parallax hook для hero visual
- Create: `src/lib/cx.ts` - небольшой helper для className при необходимости
- Create: `src/App.test.tsx` - тест рендера основных секций
- Create: `src/components/ServicesSection.test.tsx` - тест структуры секции услуг

### Task 1: Scaffold React + Vite app

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`

- [ ] **Step 1: Write the failing smoke test**

```tsx
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Alexi landing shell', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /hi, i'm alexi/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --runInBand`
Expected: FAIL with module/file not found for `App` or missing project setup

- [ ] **Step 3: Write minimal project scaffolding**

```json
{
  "name": "alexi-landing",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "preview": "vite preview"
  }
}
```

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
import './styles/animations.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **Step 4: Run test to verify project setup reaches the app**

Run: `npm test -- --runInBand`
Expected: FAIL because `App` exists but hero heading/sections are not implemented yet

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts index.html src/main.tsx
git commit -m "chore: scaffold alexi landing app"
```

### Task 2: Build the page skeleton and content model

**Files:**
- Create: `src/App.tsx`
- Create: `src/data/content.ts`
- Create: `src/components/SectionLabel.tsx`
- Modify: `src/App.test.tsx`

- [ ] **Step 1: Write the failing structure test**

```tsx
test('renders all primary landing sections', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /brand motion/i })).toBeInTheDocument();
  expect(screen.getByText(/featured projects/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL because the sections are not rendered yet

- [ ] **Step 3: Write minimal page composition and content arrays**

```tsx
export default function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <SelectedWorksStrip />
        <AboutSection />
        <ServicesSection />
        <FeaturedProjects />
        <MotionSnapshots />
      </main>
    </div>
  );
}
```

```ts
export const services = [
  { id: '01', title: 'Brand Motion', description: 'Logo animation, brand films, visual identity in motion.' },
  { id: '02', title: 'Product Visuals', description: 'Product launches, explainer videos, 3D and motion graphics.' },
  { id: '03', title: 'Social Content', description: 'Short-form videos, ads, and content that performs.' },
];
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/data/content.ts src/components/SectionLabel.tsx src/App.test.tsx
git commit -m "feat: add landing structure and content model"
```

### Task 3: Implement visual system and hero/header

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/styles/global.css`
- Create: `src/styles/animations.css`

- [ ] **Step 1: Write the failing hero test**

```tsx
test('renders hero actions and freelance badge', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /view projects/i })).toBeInTheDocument();
  expect(screen.getByText(/available for freelance/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL because header/hero details are missing

- [ ] **Step 3: Implement header, hero layout, tokens, and dark visual treatment**

```tsx
<section className="hero" id="top">
  <div className="hero-copy">
    <h1>HI, I'M ALEXI</h1>
    <p>I create bold visuals, rhythmic storytelling, and memorable brand motion.</p>
    <a href="#projects" className="button-primary">View Projects</a>
  </div>
  <div className="hero-art" aria-hidden="true">
    <div className="hero-orb hero-orb-large" />
    <div className="hero-sculpture" />
    <div className="hero-badge">AVAILABLE FOR FREELANCE</div>
  </div>
</section>
```

```css
:root {
  --bg: #050505;
  --surface: #0d0f14;
  --text: #eef3fb;
  --muted: rgba(238, 243, 251, 0.72);
  --line: rgba(255, 255, 255, 0.12);
  --accent: #b8c8de;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx src/components/Hero.tsx src/styles/global.css src/styles/animations.css src/App.test.tsx
git commit -m "feat: add hero and visual system"
```

### Task 4: Implement middle sections and services behavior

**Files:**
- Create: `src/components/SelectedWorksStrip.tsx`
- Create: `src/components/AboutSection.tsx`
- Create: `src/components/ServicesSection.tsx`
- Create: `src/components/ServicesSection.test.tsx`

- [ ] **Step 1: Write the failing services test**

```tsx
import { render, screen } from '@testing-library/react';
import ServicesSection from './ServicesSection';

test('renders three numbered service rows', () => {
  render(<ServicesSection />);
  expect(screen.getByText('01')).toBeInTheDocument();
  expect(screen.getByText(/brand motion/i)).toBeInTheDocument();
  expect(screen.getByText(/product visuals/i)).toBeInTheDocument();
  expect(screen.getByText(/social content/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/components/ServicesSection.test.tsx`
Expected: FAIL because the component does not exist yet

- [ ] **Step 3: Implement the works strip, about section, and light services band**

```tsx
{services.map((service) => (
  <article key={service.id} className="service-row">
    <span className="service-index">{service.id}</span>
    <h3>{service.title}</h3>
    <p>{service.description}</p>
    <span aria-hidden="true" className="service-plus">+</span>
  </article>
))}
```

```css
.services-section {
  background: linear-gradient(180deg, #f6f3ee 0%, #ffffff 100%);
  color: #090909;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/components/ServicesSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/SelectedWorksStrip.tsx src/components/AboutSection.tsx src/components/ServicesSection.tsx src/components/ServicesSection.test.tsx
git commit -m "feat: add content sections and services band"
```

### Task 5: Implement featured projects, snapshots rail, and motion hooks

**Files:**
- Create: `src/components/FeaturedProjects.tsx`
- Create: `src/components/MotionSnapshots.tsx`
- Create: `src/hooks/useReveal.ts`
- Create: `src/hooks/useParallax.ts`
- Create: `src/lib/cx.ts`

- [ ] **Step 1: Write the failing project test**

```tsx
test('renders featured project names', () => {
  render(<App />);
  expect(screen.getByText('LUMEN')).toBeInTheDocument();
  expect(screen.getByText('AEGIS')).toBeInTheDocument();
  expect(screen.getByText('NEXORA')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL because featured project rows are not implemented yet

- [ ] **Step 3: Implement cinematic project rows, device cards, and reveal/parallax hooks**

```tsx
const projectRows = featuredProjects.map((project, index) => (
  <article key={project.name} className="project-row">
    <span>{String(index + 1).padStart(2, '0')}</span>
    <div>
      <h3>{project.name}</h3>
      <p>{project.meta}</p>
    </div>
    <button type="button" aria-label={`Play ${project.name}`}>Play</button>
  </article>
));
```

```ts
export function useReveal<T extends HTMLElement>() {
  // attach IntersectionObserver and return ref + visible state
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/App.test.tsx src/components/ServicesSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/FeaturedProjects.tsx src/components/MotionSnapshots.tsx src/hooks/useReveal.ts src/hooks/useParallax.ts src/lib/cx.ts src/App.test.tsx
git commit -m "feat: add featured projects and motion hooks"
```

### Task 6: Responsive polish and verification

**Files:**
- Modify: `src/styles/global.css`
- Modify: `src/styles/animations.css`
- Modify: `src/App.tsx`

- [ ] **Step 1: Write the failing responsive assertion**

```tsx
test('keeps snapshots section visible in the page', () => {
  render(<App />);
  expect(screen.getByText(/motion snapshots/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails if the section is missing**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL only if responsive polish removed or omitted the snapshots section

- [ ] **Step 3: Add responsive breakpoints, spacing polish, reduced-motion support, and final visual tuning**

```css
@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

- [ ] **Step 4: Run full verification**

Run: `npm test`
Expected: PASS

Run: `npm run build`
Expected: PASS with Vite production build output

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css src/styles/animations.css src/App.tsx
git commit -m "feat: polish responsive landing experience"
```

## Self-Review

- Spec coverage:
  - Header, hero, works strip, about, services, featured projects, snapshots, motion and responsive behavior all mapped to tasks.
  - Темная визуальная система и светлая services band покрыты отдельными задачами.
- Placeholder scan:
  - План не содержит `TODO`, `TBD` и ссылок вида “сделать аналогично”.
- Type consistency:
  - `App`, `ServicesSection`, `useReveal`, `useParallax`, `featuredProjects`, `services` используются последовательно во всех задачах.
