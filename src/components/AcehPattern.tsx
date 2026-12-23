import { useId } from "react";

/** Pucok Reubong: segitiga pucuk rebung berlapis, satu baris atau memenuhi bidang. */
export function AcehPattern({ variant }: { variant: "divider" | "background" }) {
  const id = useId();
  const divider = variant === "divider";

  return (
    <svg
      aria-hidden="true"
      className={
        divider
          ? "block h-2 w-full text-gold opacity-35"
          : "pattern-drift pointer-events-none absolute inset-x-0 -top-16 h-[calc(100%+8rem)] w-full text-white opacity-5"
      }
    >
      <defs>
        {divider ? (
          <pattern id={id} width="16" height="8" patternUnits="userSpaceOnUse">
            <path
              d="M0 7.5 8 .5l8 7M4.5 7.5 8 4.3l3.5 3.2M0 7.5h16"
              fill="none"
              stroke="currentColor"
            />
          </pattern>
        ) : (
          <pattern id={id} width="56" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M0 63 28 3l28 60ZM10 63l18-40 18 40M20 63l8-19 8 19M0 3l5 9M56 3l-5 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
