'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';

const GradientWaves = dynamic(() => import('./GradientWaves'), {
  ssr: false,
  loading: () => null,
});

type ConnectionLike = {
  saveData?: boolean;
  effectiveType?: string;
};

const getConnection = () =>
  (navigator as Navigator & { connection?: ConnectionLike }).connection;

// No standard event exists for save-data / effectiveType changes; re-check
// when the window is focused again, which is when a connection change matters.
const subscribeToConnection = (onChange: () => void) => {
  window.addEventListener('focus', onChange);
  return () => window.removeEventListener('focus', onChange);
};

const canUseMotion = () => {
  const connection = getConnection();
  const saveData = connection?.saveData === true;
  const slowConnection = /^(slow-)?2g$/.test(connection?.effectiveType ?? '');
  return !saveData && !slowConnection;
};

// Server and first hydration render the still field; the client opts in after.
const canUseMotionOnServer = () => false;

/**
 * A still of the sunset field, used wherever the animated WebGL layer is
 * intentionally disabled. The colors mirror the shader palette below.
 */
function StaticField() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse at 28% 68%, hsl(var(--sunset-wave) / 0.42) 0%, hsl(var(--accent-sunset-start) / 0.16) 38%, transparent 72%)',
      }}
    />
  );
}

/**
 * The sunset field that sits behind the entire site — the original hero
 * background, promoted to a fixed page-wide layer. The darkening veil keeps
 * copy legible on every page without flattening the waves.
 *
 * The raymarch is the home page's signature, so that is the only route that
 * pays its continuous GPU cost. Inner routes and constrained connections
 * (save-data / 2G) get the still field instead; reduced-motion is handled by
 * GradientWaves itself, which renders a single frame without a render loop.
 */
export default function GlobalBackground() {
  const pathname = usePathname();
  const allowMotion = useSyncExternalStore(
    subscribeToConnection,
    canUseMotion,
    canUseMotionOnServer,
  );

  const animated = pathname === '/' && allowMotion;

  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-background" aria-hidden="true">
      <div className="absolute inset-0 opacity-90">
        {animated ? (
          <GradientWaves
            horizonColor="#DC3D43"
            waveColor="#DC3D43"
            crestColor="#FF512F"
            speed={0.4}
            amplitude={2.5}
            waveScale={0.6}
            waveRatio={0.9}
            swell={35}
            turbulence={20}
            tilt={1.11}
            zoom={1.0}
            height={5.5}
            fogDepth={15}
            detail="low"
            brightness={1}
            opacity={1}
            mouseInteraction={false}
            parallaxStrength={0.5}
            grain={false}
            maxDpr={1}
            fps={24}
            resolutionScale={0.4}
          />
        ) : (
          <StaticField />
        )}
      </div>
      {/* A single veil: dark enough for text, light enough to keep the sunset. */}
      <div className="absolute inset-0 bg-background/35" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background/90 to-transparent" />
    </div>
  );
}
