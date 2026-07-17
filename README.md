# Megha Singh — Personal Portfolio

A modern, responsive personal portfolio website built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- Clean, minimal design with light/dark mode
- Fully responsive (mobile, tablet, desktop)
- Smooth scroll animations (Framer Motion)
- Glassmorphism and gradient accents
- SEO-friendly meta tags
- Modular, production-ready component architecture
- Downloadable resume (PDF included in `/public`)

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React icons
- react-helmet-async

## Getting Started

```bash
cd megha-portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customization

All portfolio content lives in a single data file:

```
src/data/portfolio.ts
```

Update this file to change:
- Personal info, contact links, and bio
- Skills and proficiency levels
- Work experience and achievements
- Projects (descriptions, tech stack, links)
- Certifications and education

Items marked **PLACEHOLDER** need your input (GitHub URL, project links, credential URLs, etc.).

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, ThemeToggle
│   ├── sections/     # Hero, About, Skills, Experience, etc.
│   └── ui/           # Reusable Button, Card, AnimatedSection
├── context/          # Theme provider
├── data/             # Portfolio content (single source of truth)
├── App.tsx
├── main.tsx
└── index.css
```

## Deploy

Deploy to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any static host:

```bash
npm run build
# Upload the `dist/` folder
```

## License

Private — © Megha Singh
