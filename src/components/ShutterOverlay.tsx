import { useEffect, useState } from 'react';

interface ShutterOverlayProps {
  triggerKey: number;
}

export function ShutterOverlay({ triggerKey }: ShutterOverlayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 360);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none overflow-hidden flex items-center justify-center"
    >
      {/* Top & bottom mechanical focal-plane shutter curtains */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-black animate-shutter-top" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-black animate-shutter-bottom" />

      {/* Subtle white exposure flash */}
      <div className="absolute inset-0 bg-white animate-shutter-flash" />

      {/* Crisp geometric aperture iris ring */}
      <svg
        viewBox="0 0 120 120"
        className="relative w-32 h-32 text-white animate-shutter-iris"
        fill="none"
      >
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
        <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.9" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45;
          return (
            <line
              key={i}
              x1="60"
              y1="8"
              x2="84"
              y2="48"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeOpacity="0.85"
              transform={`rotate(${angle} 60 60)`}
            />
          );
        })}
      </svg>
    </div>
  );
}
