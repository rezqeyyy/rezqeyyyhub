'use client';
// A short moving picture. Until it is near the screen, or when motion is off, the first frame stands in for it.
import { useEffect, useRef, useState } from 'react';

const VID = process.env.NEXT_PUBLIC_VID ?? '/vid/';
export function Loop({ name, alt, width, height }: { name: string; alt: string; width: number; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && !document.documentElement.classList.contains('still')), { rootMargin: '150px' });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return <div className="loop" ref={box}><img src={`${VID}${name}${on ? '' : '-0'}.webp`} alt={alt} width={width} height={height} loading="lazy" /></div>;
}
