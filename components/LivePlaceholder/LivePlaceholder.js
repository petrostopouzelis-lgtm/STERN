/** Keeps the footer from jumping while the content loads (static build, lib/live-content.js). */
export default function LivePlaceholder() {
  return <div aria-busy="true" style={{ minHeight: "60vh" }} />;
}
