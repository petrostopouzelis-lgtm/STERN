import Image from "next/image";
import Link from "next/link";
import styles from "./LocationsMap.module.css";

/**
 * Map of Frankfurt, Offenbach and Rodgau (Figma "Frame 166", Components 4–6).
 *
 * Default: grey areas with the town name. Hover / keyboard focus: the area
 * grows, takes its brand colour and shows the logo (Figma "Vector" variants).
 * Below 1200px and on touch screens the coloured version is always shown, as in
 * the Figma tablet and mobile frames.
 *
 * Positions are percentages of the 536 x 488 Figma frame, so the map scales
 * with its column.
 */
const REGIONS = [
  {
    id: "frankfurt",
    name: "Frankfurt",
    box: { left: "0%", top: "4.3%", width: "68.66%", height: "75.61%" },
    bleed: "-0.81% -0.82%",
    label: { left: "44.27%", top: "48.35%" },
    logo: { src: "/brand/frankfurt-monogram-white.png", width: 335, height: 297, size: "12.6%", shiftX: "6.3%" },
  },
  {
    id: "offenbach",
    name: "Offenbach",
    box: { left: "52.05%", top: "35.66%", width: "25.75%", height: "32.38%" },
    bleed: "-1.9% -2.17%",
    label: { left: "14.91%", top: "53.47%" },
    logo: { src: "/brand/offenbach-monogram-white.png", width: 103, height: 52, size: "34.8%", shiftX: "0%" },
  },
  {
    id: "rodgau",
    name: "Rodgau",
    box: { left: "72.2%", top: "59.43%", width: "26.12%", height: "40.37%" },
    bleed: "-1.52% -2.14%",
    label: { left: "27.38%", top: "47.13%" },
    logo: { src: "/brand/rodgau-monogram-white.png", width: 161, height: 138, size: "34.1%", shiftX: "0%" },
  },
];

/** links: { frankfurt, offenbach, rodgau } -> href for each area */
export default function LocationsMap({ links }) {
  return (
    <div className={styles.map}>
      {REGIONS.map((region) => (
        <Link
          key={region.id}
          href={links[region.id]}
          className={styles.region}
          style={{ ...region.box, "--bleed": region.bleed }}
        >
          <Image src={`/images/map/${region.id}.svg`} alt="" fill unoptimized className={styles.shape} />
          <Image
            src={`/images/map/${region.id}-active.svg`}
            alt=""
            fill
            unoptimized
            className={`${styles.shape} ${styles.shapeActive}`}
          />
          <span className={styles.label} style={region.label}>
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
