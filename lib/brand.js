import { site } from "next/root-params";
import { brands, defaultBrandId, hasBrand } from "@/config/brands";

/**
 * The brand of the page being rendered, for Server Components and server
 * utilities. The domain decides it (proxy.js rewrites to /<brand>/<lang>/…),
 * and `site` is that first segment of app/[site]/[lang].
 * Client components use useBrand() from components/BrandProvider instead.
 */
export async function getBrand() {
  const id = await site();
  return hasBrand(id) ? brands[id] : brands[defaultBrandId];
}
