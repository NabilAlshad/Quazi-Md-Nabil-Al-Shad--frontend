# PPA Landing Page

[Live Demo](https://quazi-md-nabil-al-shad-frontend.vercel.app/)

A feature-driven course landing page built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- GSAP
- Lucide React

## Installation

### Prerequisites

- Node.js 20 or newer
- npm

### Setup

```bash
git clone <your-repository-url>
cd wa-mac-task
npm install
```

### Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

The project uses the App Router under `src/app` and keeps most page sections inside `src/features`. Shared primitives live under `src/shared`, while styling and providers stay in their own top-level folders.

```text
wa-mac-task/
|-- public/
|   |-- assets/
|   |   |-- icons/
|   |   `-- images/
|-- src/
|   |-- app/
|   |   |-- layout.tsx
|   |   |-- loading.tsx
|   |   `-- page.tsx
|   |-- features/
|   |   |-- hero/
|   |   |   |-- components/
|   |   |   |   `-- HeroBanner.tsx
|   |   |   |-- data/
|   |   |   |-- constants/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- problem/
|   |   |   |-- components/
|   |   |   |   `-- ProblemSection.tsx
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- focus-skill/
|   |   |   |-- components/
|   |   |   |   `-- FocusSkillSection.tsx
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- blueprint/
|   |   |   |-- components/
|   |   |   |   `-- BlueprintSection.tsx
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- course-curriculum/
|   |   |   |-- components/
|   |   |   |   |-- CourseCurriculumSection.tsx
|   |   |   |   |-- CourseCurriculumModule.tsx
|   |   |   |   `-- CourseCurriculumFeatureCard.tsx
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- testimonials/
|   |   |   |-- components/
|   |   |   |   |-- TestimonialsSection.tsx
|   |   |   |   |-- TestimonialCard.tsx
|   |   |   |   |-- TestimonialsHeader.tsx
|   |   |   |   `-- TestimonialsControls.tsx
|   |   |   |-- constants/
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   |-- pricing/
|   |   |   |-- components/
|   |   |   |   |-- PricingSection.tsx
|   |   |   |   |-- PricingSummary.tsx
|   |   |   |   |-- PricingOfferCard.tsx
|   |   |   |   |-- GradientBorderCard.tsx
|   |   |   |   |-- PricingTimeUnit.tsx
|   |   |   |   `-- useCountdown.ts
|   |   |   |-- constants/
|   |   |   |-- data/
|   |   |   |-- types/
|   |   |   `-- index.ts
|   |   `-- footer/
|   |       |-- components/
|   |       |   |-- FooterSection.tsx
|   |       |   |-- ArrowButton.tsx
|   |       |   |-- AvatarStack.tsx
|   |       |   |-- GradientDivider.tsx
|   |       |   `-- StudentCard.tsx
|   |       |-- data/
|   |       |-- types/
|   |       `-- index.ts
|   |-- providers/
|   |   `-- ThemeProvider.tsx
|   |-- shared/
|   |   |-- components/
|   |   |   |-- animation/
|   |   |   |-- layout/
|   |   |   `-- ui/
|   |   `-- utils/
|   |-- styles/
|   |   `-- globals.css
|   `-- lib/
|       `-- utils.ts
|-- next.config.ts
|-- eslint.config.mjs
|-- postcss.config.mjs
|-- package.json
`-- tsconfig.json
```

## Structure Notes

- `src/app/page.tsx` composes the landing page from feature sections.
- Each folder in `src/features` owns one page section and may contain colocated `data`, `types`, `constants`, hooks, or local subcomponents.
- `src/shared/components/ui` contains reusable UI primitives such as `Badge`, `Button`, `Input`, and `Text`.
- `src/shared/components/layout` contains shared layout elements like the navbar.
- `public/assets` stores static images and icons used by the sections.

## Development Notes

- The project uses dynamic imports for several landing-page sections to keep composition clean inside `src/app/page.tsx`.
- Global styles live in `src/styles/globals.css`.
- Linting is available through `npm run lint`.
