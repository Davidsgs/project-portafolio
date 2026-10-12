'use client';

import { useEffect } from 'react';
import { applyGlass, detectGlass, readCache } from '@/lib/glassTier';

// Starts on the light material (SSR default). A cached verdict applies immediately; otherwise
// detection runs after load so the fps probe doesn't measure page-load jank.
export function GlassTier() {
  useEffect(() => {
    const cached = readCache();
    if (cached) {
      applyGlass(cached);
      return;
    }

    let cancelled = false;
    const run = () => detectGlass().then((glass) => { if (!cancelled) applyGlass(glass); });

    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', run);
    };
  }, []);

  return null;
}
