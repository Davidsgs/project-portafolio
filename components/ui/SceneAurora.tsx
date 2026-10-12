'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const SCENES = ['hero', 'services', 'urgency', 'contact', 'portfolio', 'about', 'team'];

// Global aurora whose palette crossfades to match the section in the middle of the viewport.
// Colors are registered @property values in globals.css, so the browser interpolates them.
// Also marks off-screen sections `data-idle` so globals.css pauses their ambient animations.
export function SceneAurora() {
  const [scene, setScene] = useState('hero');
  const pathname = usePathname();

  useEffect(() => {
    const sections = SCENES.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);

    const sceneIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setScene(e.target.id); }),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    const idleIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-idle', !e.isIntersecting)),
      { rootMargin: '0px' }
    );
    sections.forEach((el) => { sceneIo.observe(el); idleIo.observe(el); });

    return () => { sceneIo.disconnect(); idleIo.disconnect(); };
  }, [pathname]);

  return (
    <div className="aurora" data-scene={scene} aria-hidden="true">
      <span /><span /><span />
    </div>
  );
}
