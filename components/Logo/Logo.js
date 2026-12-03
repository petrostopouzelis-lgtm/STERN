import Image from "next/image";
import { brands, defaultBrandId } from "@/config/brands";

/**
 * Brand logo. Reads the current brand's files from config/brands.js.
 *
 *   <Logo />                               full logo, brand colour, 213px wide (PC header)
 *   <Logo variant="monogram" width={45} /> mobile header
 *   <Logo color="white" width={142} />      footer
 *   <Logo alt="" … />                       decorative (next to a heading that names the page)
 */
export default function Logo({
  variant = "full",
  color = "primary",
  width = 213,
  brand = brands[defaultBrandId],
  priority = false,
  className,
  alt,
}) {
  const key = `${variant}${color === "white" ? "White" : ""}`;
  const file = brand.logos[key] || brand.logos.full;
  const height = Math.round((width * file.height) / file.width);
  return (
    <Image
      src={file.src}
      alt={alt ?? brand.companyName}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
