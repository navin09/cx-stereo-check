import type { ReactNode } from "react";

interface IconProps {
  size?: number;
  className?: string;
}

const Stroke = ({ size = 16, className, children }: IconProps & { children: ReactNode }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

export const SlidersIcon = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <path d="M15 5v4M9 15v4" />
  </Stroke>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </Stroke>
);

export const SunIcon = (props: IconProps) => (
  <Stroke {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Stroke>
);

export const MoonIcon = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </Stroke>
);

export const WaveformIcon = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M2 12h3l2-6 4 13 3-10 2 5 1-2h5" />
  </Stroke>
);

const SPEAKER = "M11 5 6 9H3v6h3l5 4V5Z";

// Matches the level: 0 is muted, below 50% one wave, otherwise two.
export const VolumeIcon = ({ level, ...props }: IconProps & { level: number }) => (
  <Stroke {...props}>
    <path d={SPEAKER} />
    {level <= 0 && <path d="m16 9 6 6M22 9l-6 6" />}
    {level > 0 && <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />}
    {level >= 0.5 && <path d="M18.5 6.5a8 8 0 0 1 0 11" />}
  </Stroke>
);

// Quieter / louder ends of the volume slider.
export const VolumeMinIcon = (props: IconProps) => (
  <Stroke {...props}>
    <path d={SPEAKER} />
  </Stroke>
);

export const PlayIcon = ({ size = 12, className }: IconProps) => (
  <svg className={className} width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
    <path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5Z" fill="currentColor" />
  </svg>
);
