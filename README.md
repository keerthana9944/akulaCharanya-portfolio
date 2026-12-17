# Akula Charanya — Personal Portfolio

### Healthcare Informatics | Data Analytics | Artificial Intelligence | Digital Health

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

> Connecting healthcare, data and intelligence.

A modern, responsive personal portfolio showcasing my academic journey, healthcare research projects, technical expertise, and clinical experience at the intersection of healthcare and technology.

---

## About Me

I am an MSc Healthcare Informatics and Data Analytics student at **The Apollo University, Chittoor**, with an undergraduate background in Community Science, specializing in Foods & Nutrition.

With clinical internship experience and an interest in healthcare technology, I am exploring how data analytics, evidence-grounded artificial intelligence, and clinical information systems can support informed healthcare decisions and patient-centered innovation.

### Academic Highlights

- **MSc:** Healthcare Informatics and Data Analytics
- **University:** The Apollo University
- **CGPA:** 9.8/10 (First Semester)
- **Undergraduate Specialization:** Foods & Nutrition
- **Clinical Experience:** Junior Dietitian Intern at Virinchi Hospitals, Hyderabad

---

## About the Portfolio

This portfolio brings together my academic background, research interests, healthcare projects, technical capabilities, and clinical experience in a single digital space.

The website features a minimal editorial design inspired by modern healthcare technology and scientific research, with an emphasis on accessibility, visual storytelling, and professional presentation.

---

## Featured Projects

### 1. T2D-EviGuide

**Early Disease Prediction Using AI and Multimodal Clinical Data**

An evidence-grounded clinical decision-support research prototype being developed for early Type 2 Diabetes risk assessment.

The project integrates structured patient information, established diabetes risk-screening methods, medical literature retrieval, and LLM-assisted clinical summaries.

#### Key Contributions

- FINDRISC-based diabetes risk screening
- Retrieval-Augmented Generation (RAG)
- Medical literature and clinical guideline retrieval
- Evidence-supported clinical summary generation
- Clinical workflow orchestration
- Clinical safety verification
- Interactive Streamlit application
- PDF report generation

**Technologies & Concepts:** Python, Streamlit, RAG, LLMs, FINDRISC, Clinical Decision Support.

**Project Status:** Academic Research Prototype — In Development

[View Project Repository](https://github.com/dharani-bot/T2D-EviGuide)

> This project is an academic research prototype and is not a clinically validated diagnostic system or a substitute for professional medical judgment.

### 2. Hospital Resource Management Dashboard

A healthcare analytics dashboard designed to monitor hospital resources and operational indicators through meaningful data visualizations.

#### Key Contributions

- Hospital bed availability and occupancy analysis
- ICU utilization monitoring
- Clinical staff availability analysis
- Emergency cases and patient discharge visualization
- Patient waiting-time analysis
- Hospital resource monitoring

**Focus Areas:** Healthcare Analytics, Data Visualization, Hospital Operations, Resource Management.

---

## Portfolio Features

- Clean and minimal healthcare-inspired design
- Fully responsive website layouts
- Dedicated research project case studies
- Interactive clinical workflow diagrams
- Healthcare analytics visualizations
- Evidence-grounded AI architecture illustrations
- Academic and clinical experience timelines
- Categorized technical expertise
- Research interests showcase
- Downloadable professional CV
- Smooth animations and micro-interactions
- Accessible navigation
- Professional contact and social profile integration

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18 | Component-based frontend development |
| TypeScript | Type-safe application development |
| Vite | Development and production bundling |
| Tailwind CSS | Responsive styling and design system |
| Framer Motion | Animations and transitions |
| Recharts | Healthcare data visualization |
| React Router | Client-side routing |
| Lucide React | Modern iconography |
| SVG | Interactive workflow and research diagrams |

---

## Design System

The portfolio follows a refined editorial design that reflects the intersection of healthcare, research, and technology.

### Color Palette

| Color | Hex Code |
|-------|----------|
| Deep Navy | `#0B253A` |
| Clinical Teal | `#087F8C` |
| Warm Off-white | `#FAFAF7` |
| Soft Sage | `#DDECE7` |
| Slate Gray | `#64748B` |

### Typography

- **Plus Jakarta Sans** — Headings
- **Newsreader** — Editorial accents
- **Inter** — Body content

The visual identity prioritizes simplicity, readability, accessibility, and professional credibility.

---

## Website Structure

| Route | Description |
|-------|-------------|
| `/` | Homepage, professional introduction, projects, expertise, education, and experience |
| `/projects/t2d-eviguide` | Detailed T2D-EviGuide research case study |
| `/projects/hospital-resource-management` | Hospital resource management case study |

---

## Project Architecture

The application follows a modular, component-based architecture with centralized portfolio content.

```text
portfolio/
├── public/
│   ├── documents/
│   │   └── Akula_Charanya_CV.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   ├── sections/
│   ├── pages/
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── education.ts
│   │   └── experience.ts
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vercel.json
└── README.md
```

Centralized data files make it easy to update professional information, academic achievements, technical skills, and research projects.

---

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js
- npm
- Git

### Installation

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Production Build

Generate an optimized production build:

```bash
npm run build
```

The production-ready files will be generated inside the `dist` directory.

### Code Quality

Run the linting checks:

```bash
npm run lint
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Run code quality checks |
| `npm run build` | Generate the production build |

---

## Deployment

The portfolio is configured for deployment on Vercel.

1. Push the repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/).
3. Import the repository.
4. Select Vite as the framework preset.
5. Configure the build settings.
6. Deploy the application.

### Deployment Configuration

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Client-side routing is configured through `vercel.json` to support direct navigation to individual project case study pages.

---

## Research Interests

- Healthcare Informatics
- Healthcare Data Analytics
- Artificial Intelligence in Healthcare
- Retrieval-Augmented Generation
- Clinical Decision Support Systems
- Electronic Health Records
- Digital Health
- Clinical Research
- Public Health

---

## Research Ethics & Data Privacy

This portfolio is intended for academic, research, and professional presentation.

- Illustrative healthcare dashboards use synthetic demonstration data.
- No real patient records or confidential clinical information are exposed.
- Illustrative visualizations do not represent verified clinical outcomes.
- Academic research prototypes are not presented as clinically validated medical products.
- Responsible and evidence-grounded AI principles guide the presentation of healthcare research.

---

## Connect With Me

I welcome opportunities to learn, collaborate, and contribute to healthcare informatics, clinical research, healthcare analytics, and AI-enabled digital health initiatives.

[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:akulacharanya0603@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/akula-charanya-22b0a4256)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/akulacharanya0603-coder)

**Location:** Hyderabad, India

---

<div align="center">

### Driven by curiosity. Grounded in evidence. Inspired by healthcare.

**Akula Charanya**

Healthcare Informatics | Data Analytics | Digital Health

© 2026 Akula Charanya. All rights reserved.

</div>
