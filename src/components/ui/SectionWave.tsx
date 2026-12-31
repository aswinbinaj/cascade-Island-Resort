interface SectionWaveProps {
  from: string;
  to: string;
  flip?: boolean;
  className?: string;
}

/**
 * Low-profile organic curve creating a serene backwater-like flow
 * between contrasting editorial sections without heavy borders or seams.
 */
export function SectionWave({ from, to, flip = false, className = "" }: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 w-full overflow-hidden leading-none pointer-events-none select-none -mt-px -mb-[2px] ${className}`}
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-8 sm:h-11 lg:h-[58px] translate-y-px ${flip ? "scale-x-[-1]" : ""}`}
      >
        <path
          d="M0,36 C240,70 480,4 720,30 C960,56 1200,10 1440,34 L1440,76 L0,76 Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
