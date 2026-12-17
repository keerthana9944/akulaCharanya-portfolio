# Akula Charanya — Healthcare Informatics, Data Analytics & AI Portfolio

Minimal editorial personal portfolio for **Akula Charanya**, MSc Healthcare Informatics and Data Analytics student at The Apollo University, Chittoor, India.

## Technology Stack

- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS (`Plus Jakarta Sans` headings, `Newsreader` editorial serif accent, `Inter` body)
- **Motion:** Framer Motion (respecting `prefers-reduced-motion`)
- **Charts & Diagrams:** Recharts + custom accessible SVG diagrams
- **Icons:** Lucide React
- **Routing:** React Router (`/`, `/projects/t2d-eviguide`, `/projects/hospital-resource-management`)

## Architecture

- **Homepage (`/`):** Scannable personal portfolio (`Hero`, `Highlights`, `About` with Strengths & Languages, `SelectedWork`, `Expertise`, `Education` with Certifications & Conferences, `Experience`, `ResearchInterests`, `Contact`).
- **Case Studies:** Detailed research architecture, seven-stage workflow diagram, RAG evidence diagram, illustrative Streamlit interface preview, and hospital analytics visualizations live on `/projects/t2d-eviguide` and `/projects/hospital-resource-management`.
- **Centralized Data (`src/data/`):** `profile.ts`, `projects.ts`, `skills.ts`, `education.ts`, and `experience.ts`.
- **Public Assets (`public/`):** Custom `AC` favicon (`favicon.svg`), `robots.txt`, `sitemap.xml`, and public-safe CV (`documents/Akula_Charanya_CV.pdf`).

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/) (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Client-side routes are configured in `vercel.json`.
