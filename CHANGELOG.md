# CHANGELOG

## [1.0.0] - Landing Page Nostra Labs (Multilenguaje + Animaciones)

### Added
- **Arquitectura i18n**: Soporte completo y nativo usando App Router (`en` y `es`) con detección mediante middleware.
- **Diccionarios Dinámicos**: Implementación de traducciones completas para todas las áreas (Hero, About, Services, Portfolio, Contact, Navigation, Footer).
- **Animaciones Premium**: Integración de `framer-motion` para entrada sincronizada (`fadeIn`, translaciones, offsets).
- **Fase de Diseño Visual**: Sistema de diseño en Tailwind (`tailwind.config.ts`) con tipografías personalizadas (`Inter`), fondos con `backdrop-blur`, gradientes radiales simulando "nebulosas" corporativas completando un layout `dark-mode` nativo.
- **Componentes Desacoplados**:
  - `HeroSection`: Sección inicial con llamada a la acción y visual premium.
  - `AboutSection`: Estadísticas y visión integradas con layouts grid responsive.
  - `ServicesSection`: Tarjetas tipo glassmorphism con taglists iterados dinámicos.
  - `PortfolioSection`: Grilla asimétrica que exhibe 3 mega obras estelares.
  - `ContactSection`: Formulario redirigido eficientemente a la API WhatsApp nativa (`wa.me`) asegurando conversión rápida y limpia.
- **Calidad de Código**: Todo reescrito para Typescript, código modularizado y testeable, eliminando dependencias del boilerplate default de Create Next App.

### Changed
- Reestructuración fuerte en `/app`. La lógica principal convive dentro de `app/[lang]`.
- Archivos `.css`: Se eliminó el bulk previo del Next.js standard sustituido por variables CSS directas (`globals.css`) para soporte completo del Theme oscuro y tipografías puras.
- Refactorización del Tracker y Plan dentro de la memoria del agente.

### Justificación Técnica
La segmentación en componentes del lado cliente (`"use client"`) y el layout superior renderizado en el servidor nos otorga una robusta arquitectura con **Client Components** solo donde las animaciones e interacciones (`framer-motion` / Formulario de WhatsApp) lo exigen, manteniendo el resto inyectado de servidor en servidor para lograr el puntaje SEO máximo y reducir drásticamente el TTI (Time to Interactive). La redirección mediante Next Middleware asegura que el crawler capture cada idioma en directorios físicos (`/en` y `/es`), cumpliendo y excediendo el standard internacional.
