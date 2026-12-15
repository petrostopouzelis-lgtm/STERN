import Image from "next/image";
import Link from "@/components/Link/Link";
import { SHAPES } from "./shapes";
import styles from "./LocationsMap.module.css";

/**
 * Map of Frankfurt, Offenbach and Rodgau (Figma "Frame 166", Components 1–6).
 *
 * Default: three grey areas with the town name. On hover or keyboard focus an
 * area animates to its town colour, grows and shows its logo instead of the
 * name (Figma: "On hover → Change to", Smart Animate, ease in and out, 400ms).
 * Below 1200px and on touch screens the coloured version is always shown, as
 * in the Figma tablet and mobile frames.
 *
 * The outlines are inline SVG (shapes.js) so the fill can animate from grey to
 * the town colour. Only the painted shape reacts to the pointer, not its
 * bounding box, so overlapping areas don't steal each other's hover.
 *
 * Positions are percentages of the 536 x 488 Figma frame, so the map scales
 * with its column.
 */
const REGIONS = [
  {
    id: "frankfurt",
    name: "Frankfurt",
    color: "var(--color-town-frankfurt)",
    box: { left: "0%", top: "4.3%", width: "68.66%", height: "75.61%" },
    bleed: "-0.81% -0.82%",
    label: { left: "44.27%", top: "48.35%" },
    logo: { src: "/brand/frankfurt-monogram-white.png", width: 335, height: 297, size: "12.6%", shiftX: "6.3%" },
  },
  {
    id: "offenbach",
    name: "Offenbach",
    color: "var(--color-town-offenbach)",
    box: { left: "52.05%", top: "35.66%", width: "25.75%", height: "32.38%" },
    bleed: "-1.9% -2.17%",
    label: { left: "14.91%", top: "53.47%" },
    logo: { src: "/brand/offenbach-monogram-white.png", width: 103, height: 52, size: "34.8%", shiftX: "0%" },
  },
  {
    id: "rodgau",
    name: "Rodgau",
    color: "var(--color-town-rodgau)",
    box: { left: "72.2%", top: "59.43%", width: "26.12%", height: "40.37%" },
    bleed: "-1.52% -2.14%",
    label: { left: "27.38%", top: "47.13%" },
    logo: { src: "/brand/rodgau-monogram-white.png", width: 161, height: 138, size: "34.1%", shiftX: "0%" },
  },
];

/** links: { frankfurt, offenbach, rodgau } -> href for each area; className sets the size per page */
export default function LocationsMap({ links, className }) {
  return (
    <div className={className ? `${styles.map} ${className}` : styles.map}>
      {REGIONS.map((region) => (
        <Link
          key={region.id}
          href={links[region.id]}
          aria-label={region.name}
          className={styles.region}
          style={{ ...region.box, "--bleed": region.bleed, "--town": region.color }}
        >
          <svg
            className={styles.shape}
            viewBox={SHAPES[region.id].viewBox}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path className={styles.path} d={SHAPES[region.id].d} />
          </svg>
          <span className={styles.label} style={region.label} aria-hidden="true">
            {region.name}
          </span>
          <Image
            src={region.logo.src}
            alt=""
            width={region.logo.width}
            height={region.logo.height}
            className={styles.logo}
            style={{ width: region.logo.size, "--shift-x": region.logo.shiftX }}
          />
        </Link>
      ))}
    </div>
  );
}
