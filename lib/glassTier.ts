// Picks the glass material per device: 'ios' (heavy blur everywhere) only where it runs smoothly,
// 'prism' (no backdrop blur on cards on mobile) everywhere else. Result lives on <html data-glass>.

export type Glass = 'ios' | 'prism';

const KEY = 'glass-tier';
// Bump when the heuristic changes so stale cached verdicts are re-evaluated.
const VERSION = '1';

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function applyGlass(glass: Glass) {
  document.documentElement.dataset.glass = glass;
}

export function readCache(): Glass | null {
  try {
    const [v, glass] = (localStorage.getItem(KEY) ?? '').split(':');
    return v === VERSION && (glass === 'ios' || glass === 'prism') ? glass : null;
  } catch {
    return null;
  }
}

function writeCache(glass: Glass) {
  try { localStorage.setItem(KEY, `${VERSION}:${glass}`); } catch { /* private mode: just re-detect next time */ }
}

// Frames drawn over `ms`, scaled to fps. rAF is throttled in background tabs, so callers skip when hidden.
function measureFps(ms = 1000): Promise<number> {
  return new Promise((resolve) => {
    let frames = 0;
    const start = performance.now();
    const tick = (now: number) => {
      frames++;
      if (now - start < ms) requestAnimationFrame(tick);
      else resolve((frames * 1000) / (now - start));
    };
    requestAnimationFrame(tick);
  });
}

export async function detectGlass({ useCache = true } = {}): Promise<Glass> {
  if (matchMedia('(prefers-reduced-transparency: reduce)').matches) return 'prism';

  const nav = navigator as NavigatorHints;
  if (nav.connection?.saveData) return 'prism';

  if (useCache) {
    const cached = readCache();
    if (cached) return cached;
  }

  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8; // Chromium only; others are judged by the fps probe
  if (cores <= 4 || memory <= 4) {
    writeCache('prism');
    return 'prism';
  }

  // Looks capable on paper: switch the heavy material on and verify it actually holds frame rate.
  // ponytail: one 1s probe after load; a continuous monitor would catch thermal throttling too.
  applyGlass('ios');
  await new Promise((r) => setTimeout(r, 600)); // let the new blur layers rasterize first
  if (document.hidden) return 'ios'; // can't measure reliably; keep it, don't cache

  const fps = await measureFps();
  const glass: Glass = fps >= 50 ? 'ios' : 'prism';
  writeCache(glass);
  return glass;
}
