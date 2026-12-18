import { Flag } from "@/components/art/Flag";
import { BLOB } from "@/components/art/LabContours";

/** About-section artwork in place of a photo: contour rings around a summit with a flag, on evergreen. */
export function Summit({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 550" className={className} aria-hidden="true">
      <g fill="none" className="stroke-mint-text/35" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        <g transform="translate(220 300) rotate(-18)">
          {[2.6, 2.15, 1.7, 1.25, 0.82, 0.42].map((s) => (
            <path key={s} transform={`scale(${s})`} d={BLOB} />
          ))}
        </g>
      </g>
      <Flag x={188} y={224} width={64} height={80} />
    </svg>
  );
}
