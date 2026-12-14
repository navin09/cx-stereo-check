import { useMemo, type CSSProperties } from "react";

interface SineWaveProps {
  frequency: number;
  channel: "left" | "right";
}

const WIDTH = 72;
const HEIGHT = 22;
const AMPLITUDE = 7;

// Waves shown grow on a log scale: ~1.5 at 200 Hz, ~3 at 440 Hz, ~6.5 at 2000 Hz.
const cyclesFor = (frequency: number) => 1.5 + 1.5 * Math.log2(Math.max(frequency, 20) / 200);

export const SineWave = ({ frequency, channel }: SineWaveProps) => {
  const { d, shift } = useMemo(() => {
    const wavelength = WIDTH / Math.max(cyclesFor(frequency), 1);
    // Two extra wavelengths so the path can scroll by that much and loop seamlessly.
    const length = WIDTH + wavelength * 2;
    const mid = HEIGHT / 2;
    let path = `M0 ${mid}`;
    for (let x = 1; x <= Math.ceil(length); x++) {
      path += `L${x} ${(mid - AMPLITUDE * Math.sin((2 * Math.PI * x) / wavelength)).toFixed(2)}`;
    }
    return { d: path, shift: wavelength * 2 };
  }, [frequency]);

  return (
    <svg
      className={`sine-wave sine-wave--${channel}`}
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      style={{ "--wave-shift": `${shift}px` } as CSSProperties}
    >
      <path d={d} />
    </svg>
  );
};
