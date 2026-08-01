import { useMemo, type ImgHTMLAttributes } from 'react';
import { generateMediaBlob, resolveSeed } from './blob';

type BlobMediaProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
};

export function BlobMedia({ src, alt = '', className, ...imgProps }: BlobMediaProps) {
  const blob = useMemo(() => generateMediaBlob(resolveSeed(src)), [src]);

  return (
    <div className={`blob-media${className ? ` ${className}` : ''}`}>
      <svg
        className="blob-media-bg"
        viewBox="0 0 100 100"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d={blob.path} fill={blob.fill} />
      </svg>
      <img src={src} alt={alt} {...imgProps} />
    </div>
  );
}
