import { useEffect, useRef } from 'react';

/**
 * TubesBackground — Interactive 3D neon tubes that follow the cursor.
 *
 * Properly handles React StrictMode double-mount by disposing and
 * re-initializing the Three.js scene on each mount/unmount cycle.
 */
export const TubesBackground: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    let blobUrl: string | null = null;

    const init = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const res = await fetch('/lib/tubes1.min.js');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const code = await res.text();
        const blob = new Blob([code], { type: 'application/javascript' });
        blobUrl = URL.createObjectURL(blob);

        // @ts-ignore
        const module = await import(/* @vite-ignore */ blobUrl);

        if (!mounted) return;

        const TubesCursor = module.default;

        const app = TubesCursor(canvas, {
          tubes: {
            colors: ['#00f2fe', '#0070f3', '#7928ca'],
            lights: {
              intensity: 200,
              colors: ['#00f2fe', '#0070f3', '#7928ca', '#60aed5'],
            },
          },
        });

        appRef.current = app;
      } catch (err) {
        console.warn('[TubesBackground] Could not initialize:', err);
      }
    };

    init();

    // Cleanup: dispose the Three.js app so it can re-init on next mount
    return () => {
      mounted = false;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      if (appRef.current) {
        try {
          appRef.current.dispose();
        } catch {
          // ignore
        }
        appRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
};

export default TubesBackground;
