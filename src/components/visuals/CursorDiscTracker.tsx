"use client";

import { useEffect, useState } from "react";

/**
 * Lightweight decorative cursor-responsive spinning disc ring for desktop.
 * Automatically disabled on touch devices, narrow viewports, or reduced motion.
 */
export function CursorDiscTracker() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -200,
    y: -200,
    visible: false,
  });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer || window.innerWidth < 1024) {
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled || !pos.visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 20}px, ${pos.y - 20}px, 0)`,
      }}
      aria-hidden="true"
    >
      <div className="h-10 w-10 rounded-full border border-[#00D4FF]/35 shadow-[0_0_16px_rgba(0,212,255,0.2)] flex items-center justify-center animate-disc-cw">
        <div className="h-6 w-6 rounded-full border border-dashed border-[#FF6B00]/45" />
      </div>
    </div>
  );
}
