'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function Computer() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let stop;
    let request;
    function sync() {
      request?.abort();
      stop?.();
      if (media.matches) return;
      request = new AbortController();
      const { signal } = request;
      import('./dotField')
        .then(({ draw }) => draw(el, signal))
        .then((cleanup) => {
          if (signal.aborted) cleanup?.();
          else stop = cleanup;
        })
        .catch(() => {
          // The still illustration stays visible if the browser cannot draw the dots.
        });
    }
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      request?.abort();
      stop?.();
    };
  }, []);
  return (
    <div className="computer" aria-hidden="true">
      <div className="sun" />
      <Image
        className="still"
        src="/computer.webp"
        width={800}
        height={800}
        alt=""
        priority
        unoptimized
      />
      <canvas ref={canvas} />
      <svg
        className="sleep"
        viewBox="0 0 150 142"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 114l20-4-14 23 21-5" />
        <path d="M34 72l29-5-22 32 32-6" />
        <path d="M78 20l46-10-35 50 50-9" />
      </svg>
      <svg
        className="rays"
        viewBox="0 0 68 86"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path d="M51 32Q46 16 32 6M37 48Q25 38 6 39M35 65L11 75" />
      </svg>
    </div>
  );
}
