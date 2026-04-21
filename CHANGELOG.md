# CHANGELOG

## [0.3.0] - Corrección de Build y Soporte i18n Estricto

### Añadido
- **`dictionaries/index.ts`**: Lógica robusta para sanitización de diccionarios locales (`JSON.parse(JSON.stringify(m.default || m))`), solucionando incompatibilidades con los Proxies de módulo en Turbopack (Next.js 15).

### Modificado
- **`app/i18n.ts`**: Se re-exportó `getDictionary` desde la nueva configuración de diccionarios estrictos para asegurar compatibilidad de Server Components con la estructura de hidratación.
- **`app/[lang]/layout.tsx` & `app/[lang]/page.tsx`**: Soporte estricto para `params` asíncronos con el tipo `Promise<{ lang: string }>`, solucionando errores de tipado de ruta dinámica durante el proceso de compilación de Next.js 15.
- **`components/layout/Footer.tsx`**: Eliminación del handler `onError` sobre el tag de imagen. Al ser un Server Component, propiciar interactividad de cliente lanzaba un fallo de serialización al generar la build estática.

### Justificación Técnica
Resolución de errores bloqueantes del compilador estático (prerenderización) causados por el manejo de objetos dinámicos de Turbopack para i18n, los cambios en los tipados de parámetros asíncronos en las últimas versiones del App Router de Next.js, y validación estricta de EventHandlers pasados dentro de un Server Component (RSC). La app ahora finaliza su compilación a producción (SSR/SSG) con Exit code 0, lista para desplegarse.

## [0.2.0] - Paleta de Colores Dark "Noster Labs"

### Añadido
- **`components/kokonutui/beams-background.tsx`**: BeamsBackground ahora usa los colores exactos de la paleta `#4DA3FF` (azul, 65%) y `#00D1B2` (teal, 35%) vía valores HSL en canvas. Se eliminó el espectro genérico anterior.

### Modificado
- **`tailwind.config.ts`**: Se añadieron tokens `noster-dark (#0B0F14)`, `noster-accent1 (#4DA3FF)`, `noster-accent2 (#00D1B2)`, `noster-surface (#E6EDF3)` como colores de diseño central.
- **`app/globals.css`**: Fondo base del documento cambiado a `#0B0F14`. Color de texto base a `#E6EDF3`.
- **`Navigation.tsx`**: Fondo `#0B0F14`, enlace activo y CTA en `#4DA3FF`, hover con transición.
- **`HeroSection.tsx`**: Fondo `#0B0F14`, subtítulo en `#4DA3FF` con glow.
- **`AboutSection.tsx`**: Estadísticas: 99.9% en `#4DA3FF`, 50+ en `#00D1B2`, 08+ en `#E6EDF3`.
- **`ServicesSection.tsx`**: Cards `#0E1218`, iconos alternados `#4DA3FF`/`#00D1B2`, tags con borde de color según servicio.
- **`PortfolioSection.tsx`**: Gradientes superpuestos desde `#0B0F14`, labels de proyecto en `#4DA3FF` y `#00D1B2`.
- **`ContactSection.tsx`**: Glows ambientales duales, inputs con foco `#4DA3FF`, botón submit `#4DA3FF`.
- **`Footer.tsx`**: Links hover alternados en `#4DA3FF` (Twitter/Github) y `#00D1B2` (LinkedIn).

### Justificación Técnica
Refactor de identidad visual completa hacia un sistema de color oscuro cohesivo. Se usaron valores HEX directos en los componentes para garantizar fidelidad exacta con la paleta definida. El BeamsBackground mantiene su animación canvas pero reemplaza el espectro HSL genérico por los dos acentos de la marca, creando una experiencia visualmente conectada entre el fondo animado y los componentes de contenido.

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
