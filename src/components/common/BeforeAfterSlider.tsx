import { useId, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from '../ui/SafeImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Teeth alignment and brightness before dental treatment',
  afterAlt = 'Bright, healthy aligned smile after dental treatment',
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const inputId = useId();

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(raw))));
  };

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-card border border-white/80 bg-white select-none"
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDraggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        onPointerCancel={() => {
          isDraggingRef.current = false;
        }}
      >
        {/* Base layer: After image */}
        <SafeImage
          src={afterSrc}
          alt={afterAlt}
          width={800}
          height={600}
          loading="lazy"
          fallbackIcon="whitening"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Top clipped layer: Before image */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={beforeSrc}
            alt={beforeAlt}
            width={800}
            height={600}
            loading="lazy"
            fallbackIcon="tooth"
            className="h-full w-full object-cover brightness-95 saturate-75"
          />
        </div>

        {/* Pill Badges */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-pill bg-navy/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-pill bg-teal/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          After
        </span>

        {/* Divider line + handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.35)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy shadow-md border-2 border-teal">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible native range input overlay */}
        <label htmlFor={inputId} className="visually-hidden">
          Adjust before and after smile comparison slider
        </label>
        <input
          id={inputId}
          type="range"
          min={0}
          max={100}
          value={position}
          aria-valuetext={`Showing ${position}% before treatment and ${100 - position}% after treatment`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="ba-range-input absolute inset-0 z-20 h-full w-full"
        />
      </div>

      <p className="text-xs text-ink-muted text-center">
        Drag slider or use arrow keys to compare results
      </p>
    </div>
  );
}
