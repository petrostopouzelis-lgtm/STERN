import NextLink from "next/link";
import { isStaticExport } from "@/lib/static-export";

/**
 * The site's link: next/link, and a plain <a> in the static build. There the
 * public addresses differ from the folders under app/, which only a server can
 * tell the client router, so links load the next page in full.
 */
function PlainLink({ href, prefetch, replace, scroll, shallow, ...props }) {
  return <a href={href} {...props} />;
}

export default isStaticExport ? PlainLink : NextLink;
