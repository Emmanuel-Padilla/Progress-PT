import type { ImgHTMLAttributes } from 'react';
import { imageInfo } from '@/data/imageInfo';
export function OptimizedImage({ src, loading = 'lazy', decoding = 'async', sizes = '(max-width: 640px) 100vw, 640px', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const info = src ? imageInfo[src] : undefined;
  return <img src={src} width={info?.width} height={info?.height} srcSet={info?.srcSet} sizes={info?.srcSet ? sizes : undefined} loading={loading} decoding={decoding} {...props} />;
}
