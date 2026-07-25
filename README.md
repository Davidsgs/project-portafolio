# Noster Labs - Portfolio & Agency Website

![Status](https://img.shields.io/badge/State-Production-success?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)
![Next.js](https://img.shields.io/badge/Next.js-App_Router-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)

Welcome to the official repository for **Noster Labs**, a premium digital engineering studio portfolio. Built with modern web technologies, the site focuses on high performance, impeccable design, fluid animations, and a seamless bilingual user experience..

## 🚀 Key Features

- **Next.js App Router**: Leveraging the latest React paradigms, including Server Components and optimized routing.
- **Native i18n Support**: Full multi-language support (English and Spanish) via a custom dictionary implementation.
- **Dynamic Animations**: Smooth, professional entry animations and scroll interactions, powered by Framer Motion, custom CSS keyframes, and a Three.js/canvas hero backdrop.
- **Scroll-Driven Urgency Section**: A full-viewport, pinned section that steps through pain-point statements as the user scrolls, with keyword highlights and glitch-style text effects.
- **Custom Design System**: A meticulously crafted UI using Tailwind CSS, featuring glassmorphism, precise typography, and subtle radial gradients.
- **WhatsApp Integration**: The contact form and footer are routed into a WhatsApp chat hook for immediate communication.
- **Fully Responsive**: Flawless experience across mobile devices, tablets, and wide desktop screens, with motion simplified on mobile where needed.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React, App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://motion.dev/) & [Three.js](https://threejs.org/)
- **Typography**: [Google Fonts](https://fonts.google.com/) (Poppins & Space Grotesk)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router layout and pages
│   ├── [lang]/           # Internationalized routes
│   └── globals.css       # Global styles and Tailwind directives
├── components/           # Reusable UI components
│   ├── features/         # Complex components (Contact Form)
│   ├── layout/           # Global layout parts (Navigation, Footer)
│   ├── sections/         # Page sections (Hero, About, Portfolio, etc.)
│   └── ui/               # Primitive and atomic components (Cards, FadeIn)
├── dictionaries/         # JSON files for i18n (es.json, en.json)
├── public/               # Static assets (images, icons)
└── types/                # TypeScript interface definitions
```

## ⚙️ Getting Started

First, make sure you have [Node.js](https://nodejs.org/) installed.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at [http://localhost:3000](http://localhost:3000).

3. **Build for production:**
   ```bash
   npm run build
   ```

## 🌍 Internationalization (i18n)

The project uses a dictionary-based approach for translations. All copy is centralized in the `dictionaries/` folder.
- To update content, simply edit `dictionaries/es.json` (Spanish) or `dictionaries/en.json` (English).
- TypeScript automatically enforces that both dictionaries share the same structure via the `Dictionary` interface in `types/index.ts`. If you add a new key, make sure to update the type definition first.

## 📄 License

© 2026 Noster Labs. All rights reserved.

---

*Engineered by Noster Labs.*

[Live Demo](https://www.nosterlabs.com)
