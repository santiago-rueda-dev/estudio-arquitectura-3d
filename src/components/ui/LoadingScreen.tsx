import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { STUDIO_INFO } from '@/src/data/content';

interface LoadingScreenProps {
  sceneReady: boolean;
}

export function LoadingScreen({ sceneReady }: LoadingScreenProps) {
  const { progress, active } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const target = sceneReady && !active ? 100 : Math.max(progress, sceneReady ? 92 : 45);
    const interval = window.setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= target) {
          window.clearInterval(interval);
          return prev;
        }
        const step = target === 100 ? 6 : 3;
        return Math.min(target, prev + step);
      });
    }, 24);

    return () => window.clearInterval(interval);
  }, [progress, active, sceneReady]);

  useEffect(() => {
    if (displayProgress >= 100 && sceneReady) {
      const timeout = window.setTimeout(() => {
        setDismissed(true);
      }, 420);
      return () => window.clearTimeout(timeout);
    }
  }, [displayProgress, sceneReady]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1B1917] px-6 text-[#F4F1EC] transition-opacity duration-700 ${
        displayProgress >= 100 && sceneReady ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4F1EC]/55">
          {STUDIO_INFO.location}
        </p>
        <h1 className="font-serif-display mt-3 text-4xl font-normal tracking-wide text-[#F4F1EC] sm:text-5xl">
          {STUDIO_INFO.name}
        </h1>
        <p className="mt-2 text-xs tracking-wide text-[#F4F1EC]/65">
          Preparando recorrido espacial en 3D
        </p>

        {/* Hairline Architectural Progress Track */}
        <div className="mt-10 h-[1px] w-full overflow-hidden bg-[#F4F1EC]/15">
          <div
            className="h-full bg-[#B85A3A] transition-all duration-150 ease-out"
            style={{ width: `${displayProgress}%` }}
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between text-xs text-[#F4F1EC]/60">
          <span>Escena arquitectónica</span>
          <span className="tabular-nums font-medium text-[#F4F1EC]">
            {Math.round(displayProgress)}%
          </span>
        </div>
      </div>
    </div>
  );
}
