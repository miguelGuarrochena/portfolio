'use client';

import { useEffect, useRef, useState } from 'react';

/** Retrato. Guiña el ojo al hacer clic: es un guiño escondido, sin ninguna señal a propósito. */
export function Portrait() {
  const [winking, setWinking] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wink = () => {
    window.clearTimeout(timer.current);
    setWinking(true);
    timer.current = window.setTimeout(() => setWinking(false), 650);
  };

  return (
    <span className="portrait" onClick={wink}>
      <img src="/images/miguel.webp" alt="" width={320} height={320} draggable={false} />
      {winking && (
        <svg viewBox="0 0 960 960" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#f7b589" d="M549 286h40v40h-40z" />
          <path fill="#000" d="M533 306h72v19h-72z" />
          <path fill="#242424" d="M515 268h107v19H515z" />
        </svg>
      )}
    </span>
  );
}
