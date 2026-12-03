import styles from "./ProgressiveBlur.module.css";

/**
 * Figma "progressive blur": blur that grows from 0 to a maximum across an area.
 * Built from stacked backdrop-filter layers, each masked in a little further.
 * Place it inside a positioned element, above the photo it should blur.
 *
 * angle   direction in which the blur grows (CSS gradient angle):
 *         "270deg" grows towards the left, "0deg" towards the top
 * layers  [blur, from, to]: each layer is clear before `from` and fully on after
 *         `to`, measured along `angle`. Figma radii are halved for CSS.
 *
 *   <ProgressiveBlur angle="0deg" layers={[["3px", "0%", "20%"], ["6px", "20%", "40%"]]} />
 */
export default function ProgressiveBlur({ layers, angle = "180deg", className = "" }) {
  return (
    <div className={`${styles.blur} ${className}`} aria-hidden="true">
      {layers.map(([blur, from, to]) => (
        <span key={`${blur}${from}`} style={{ "--b": blur, "--from": from, "--to": to, "--angle": angle }} />
      ))}
    </div>
  );
}

/** Splits one Figma progressive blur (0 at `start`, `max` at `end`) into `steps` layers. */
export function blurLayers(max, start, end, steps = 4) {
  const span = (end - start) / steps;
  return Array.from({ length: steps }, (_, i) => [
    `${((max * (i + 1)) / steps).toFixed(2)}px`,
    `${(start + span * i).toFixed(2)}%`,
    `${(start + span * (i + 1)).toFixed(2)}%`,
  ]);
}
