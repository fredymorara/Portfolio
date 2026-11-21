'use client';

import { createScope, createTimeline, svg } from 'animejs';
import { useEffect, useRef } from 'react';

// The one animation that runs through the whole page: a dashed line that
// writes itself from top to bottom as the visitor scrolls. Everything else is
// plain scroll-revealed typography in the sections (see ChapterMoment).
const THREAD_PATH =
  'M 860 0 C 700 120 980 200 620 320 C 260 440 820 560 480 680 C 140 800 700 900 360 1000';

export default function ChapterThread() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = layer.current;
    if (!el) return;

    let timeline: ReturnType<typeof createTimeline> | null = null;
    const scope = createScope({ root: layer }).add(() => {
      const mask = el.querySelector<SVGPathElement>('.thread-mask-path');
      if (!mask) return;
      timeline = createTimeline({ autoplay: false });
      timeline.add(svg.createDrawable(mask), { draw: ['0 0', '0 1'], ease: 'linear', duration: 1000 }, 0);
    });

    const wrapper = el.parentElement;
    const update = () => {
      if (!wrapper || !timeline) return;
      const rect = wrapper.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      timeline.seek(Math.min(1, Math.max(0, -rect.top / span)) * timeline.duration);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      scope.revert();
    };
  }, []);

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-accent-sunset-start opacity-[0.38]">
        <defs>
          <mask id="chapter-thread-mask">
            <path className="thread-mask-path" d={THREAD_PATH} fill="none" stroke="white" strokeWidth="8" />
          </mask>
        </defs>
        <path d={THREAD_PATH} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="7 10" vectorEffect="non-scaling-stroke" mask="url(#chapter-thread-mask)" />
      </svg>
    </div>
  );
}
