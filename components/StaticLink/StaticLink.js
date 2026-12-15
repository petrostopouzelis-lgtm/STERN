/**
 * Stands in for next/link in the static build (next.config.mjs): a plain link.
 * The props only next/link knows are dropped.
 */
export default function StaticLink({ href, prefetch, replace, scroll, shallow, ...props }) {
  return <a href={href} {...props} />;
}
