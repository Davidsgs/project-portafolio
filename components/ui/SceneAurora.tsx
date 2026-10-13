'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const SCENES = ['hero', 'services', 'urgency', 'contact', 'portfolio', 'about', 'team'];

// Global aurora whose palette matches the section in the middle of the viewport.
// Scene changes crossfade two layers by opacity (compositor-only). Interpolating the palette colors
// instead repainted three ~75vmax gradients every frame for the whole transition, which janked phones
// at every section crossing.
// Also marks off-screen sections `data-idle` so globals.css pauses their ambient animations.
export function SceneAurora() {
  const [{ cur, prev }, setScenes] = useState<{ cur: string; prev: string | null }>({ cur: 'hero', prev: null });
  const pathname = usePathname();

  useEffect(() => {
    const sections = SCENES.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);

    const sceneIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setScenes((s) => (s.cur === e.target.id ? s : { cur: e.target.id, prev: s.cur }));
      }),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    const idleIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-idle', !e.isIntersecting)),
      { rootMargin: '0px' }
    );
    sections.forEach((el) => { sceneIo.observe(el); idleIo.observe(el); });

    return () => { sceneIo.disconnect(); idleIo.disconnect(); };
  }, [pathname]);

  // Keys are the scene names, so the layer that was current keeps its DOM node and just switches to fading out
  return (
    <>
      {prev && (
        <div
          key={prev}
          className="aurora aurora-out"
          data-scene={prev}
          aria-hidden="true"
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setScenes((s) => ({ ...s, prev: null })); }}
        >
          <span /><span /><span />
        </div>
      )}
      <div key={cur} className="aurora aurora-in" data-scene={cur} aria-hidden="true">
        <span /><span /><span />
      </div>
    </>
  );
}
