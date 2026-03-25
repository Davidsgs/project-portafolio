# CHANGELOG

## [1.1.0] - Rediseño de Interfaz "Nostra Labs"

### Añadido
- **Tailwind configuration (`tailwind.config.ts`)**: Se extendió la paleta de colores nativa con los tokens específicos de diseño, incluyendo los distintivos `brand-cyan` (`#38F2F2`), `brand-purple`, oscuros para contenedores y de contraste. Se añadió tipografía `Inter` (importada por Next.js).
- **Traducciones UI (`app/i18n.ts`, `en.json`, `es.json`)**: Ajuste en la copia en inglés para coincidir 1:1 con el diseño propuesto (p. ej., "PREMIUM WEB ENGINEERING", "OUR CORE ETHOS", "The Digital Alchemist").

### Modificado
- **Navegación (`components/layout/Navigation.tsx`)**: Reescrito para soportar un fondo oscuro (`surface-dim`) con enlaces centrados y el botón principal en color cyan.
- **Hero Section (`components/landing/HeroSection.tsx`)**: Rediseño completo para un layout de tipo split de 2 columnas (Texto a la izquierda, Imagen de perfil abstracta/hacker a la derecha). Incorporación de micro-animaciones en los botones.
- **Acerca de (`components/landing/AboutSection.tsx`)**: Refactorización al layout circular con texto en la parte de "The Digital Alchemist" y el grid inferior con métricas (99.9%, 50+, 08+).
- **Servicios (`components/landing/ServicesSection.tsx`)**: Ajuste de diseño asimétrico (Texto y descripción en el tope, tarjetas a 3 columnas horizontales en la base), sumando tags cyan pequeños estilo "etiqueta interna" en cada servicio.
- **Portafolio (`components/landing/PortfolioSection.tsx`)**: Diseño oscuro y cuadriculado para los proyectos. Tarjetas grandes sin margen interno ("Full bleed") en la imagen y bloque inferior superpuesto para títulos (ej. "Nexus Capital").
- **Contacto y Footer (`components/landing/ContactSection.tsx`, `components/layout/Footer.tsx`)**: Formulario oscuro flotante y rodapié minimalista.

### Justificación Técnica
Estos cambios conforman un refactor puramente visual/estructural de componentes React y CSS sin afectar la estructura subyacente de enrutamiento y estado de la aplicación. Tailwind classes se emplearon directamente para el diseño atómico, garantizando que el diseño fuera ultra-responsivo, aplicando variaciones `md:` y `lg:` según el ancho de pantalla.
Se adoptó una lógica *mobile-first* en todas las secciones para preservar accesibilidad y legibilidad desde teléfonos hasta resoluciones 4K, haciendo uso activo del plugin `container-queries` añadido en el config.
