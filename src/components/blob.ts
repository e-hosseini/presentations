/* Slightly darker than --paper (#f2f1ed) */
export const BLOB_COLORS_LIGHT = [
  '#e4e2da',
  '#dddacf',
  '#e8e4dc',
  '#d9d6cc',
];

/* Slightly lighter than --ink (#0b0b0b) */
export const BLOB_COLORS_DARK = [
  '#1c1c1c',
  '#242424',
  '#181818',
  '#2a2a2a',
];

export type BlobSpec = {
  path: string;
  fill: string;
};

export type BlobCorner =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

const CORNERS: BlobCorner[] = [
  'top-left',
  'top-right',
  'bottom-left',
  'bottom-right',
];

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Organic closed blob via radial points + quadratic mid-point smoothing. */
export function makeBlobPath(
  rand: () => number,
  cx: number,
  cy: number,
  radius: number,
): string {
  const count = 5 + Math.floor(rand() * 3);
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const r = radius * (0.72 + rand() * 0.36);
    pts.push({
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    });
  }

  const mid = (a: { x: number; y: number }, b: { x: number; y: number }) => ({
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  });

  const start = mid(pts[pts.length - 1], pts[0]);
  let d = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)}`;

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const next = pts[(i + 1) % pts.length];
    const m = mid(p, next);
    d += ` Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${m.x.toFixed(1)} ${m.y.toFixed(1)}`;
  }

  return `${d} Z`;
}

export function resolveSeed(key: string): number {
  return hashSeed(key);
}

/** One large centered blob; radius ~40–48 in viewBox units. */
export function generateMediaBlob(seed: number): BlobSpec {
  const rand = mulberry32(seed);
  return {
    path: makeBlobPath(rand, 50, 50, 38 + rand() * 14),
    fill: BLOB_COLORS_LIGHT[Math.floor(rand() * BLOB_COLORS_LIGHT.length)],
  };
}

/** Giant blob for slide backgrounds; only a corner portion will show. */
export function generateSlideBlob(
  seed: number,
  variant: 'light' | 'dark',
  corner?: BlobCorner,
): { blob: BlobSpec; corner: BlobCorner } {
  const rand = mulberry32(seed);
  const colors = variant === 'dark' ? BLOB_COLORS_DARK : BLOB_COLORS_LIGHT;

  return {
    blob: {
      path: makeBlobPath(rand, 50, 50, 44 + rand() * 6),
      fill: colors[Math.floor(rand() * colors.length)],
    },
    corner: corner ?? CORNERS[Math.floor(rand() * CORNERS.length)],
  };
}
