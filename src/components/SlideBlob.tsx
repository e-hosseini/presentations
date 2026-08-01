import { useMemo } from 'react';
import { generateSlideBlob, resolveSeed, type BlobCorner } from './blob';

type SlideBlobProps = {
  /** Stable key for production seeding (e.g. slide name). */
  seed: string;
  /** Match slide background: paper vs ink. */
  variant?: 'light' | 'dark';
  /** Pin the blob to a corner. */
  corner?: BlobCorner;
};

export function SlideBlob({ seed, variant = 'light', corner }: SlideBlobProps) {
  const { blob, corner: resolvedCorner } = useMemo(
    () => generateSlideBlob(resolveSeed(seed), variant, corner),
    [seed, variant, corner],
  );

  return (
    <svg
      className={`slide-blob slide-blob--${resolvedCorner}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <path d={blob.path} fill={blob.fill} />
    </svg>
  );
}
