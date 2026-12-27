import { useId } from "react";

/**
 * The half-sun from the Saanjh logo, sitting on the horizon. Inside an open
 * <details className="group"> it rises into a full sun.
 */
function HalfSun({ className = "" }: { className?: string }) {
  const clipId = useId();

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <clipPath id={clipId}>
        <rect width="32" height="22" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <circle
          cx="16"
          cy="22"
          r="10"
          fill="currentColor"
          className="transition-transform duration-500 ease-out group-open:-translate-y-[12px] motion-reduce:transition-none"
        />
      </g>
      <path
        d="M2 24h28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default HalfSun;
