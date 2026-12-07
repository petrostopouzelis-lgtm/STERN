"use client";

import Image from "next/image";
import { useBrand } from "@/components/BrandProvider/BrandProvider";

/* Each variant's slot keeps the proportions of the Frankfurt logo it was
   designed with; another company's logo is fitted inside it. A monogram may be
   up to 1.75 times as wide as its slot (Offenbach's wave is a wide shape). */
const SLOTS = {
  full: { ratio: 1031 / 3044, maxWidth: 1 },
  monogram: { ratio: 841 / 948, maxWidth: 1.75 },
};

/**
 * Brand logo, from the current brand's files in config/brands.js.
 *
 *   <Logo />                               full logo, brand colour, 213px wide (PC header)
 *   <Logo variant="monogram" width={45} /> mobile header
 *   <Logo color="white" width={142} />      footer
 *   <Logo alt="" … />                       decorative (next to a heading that names the page)
 *   <Logo brand={brands.rodgau} … />        another company's logo
 */
export default function Logo({ variant = "full", color = "primary", width = 213, brand, priority = false, className, alt }) {
  const current = useBrand();
  const b = brand || current;
  const key = `${variant}${color === "white" ? "White" : ""}`;
  const file = b.logos[key] || b.logos[variant] || b.logos.full;
  const slot = SLOTS[variant] || SLOTS.full;
  const scale = Math.min((width * slot.maxWidth) / file.width, (width * slot.ratio) / file.height);
  return (
    <Image
      src={file.src}
      alt={alt ?? b.companyName}
      width={Math.round(file.width * scale)}
      height={Math.round(file.height * scale)}
      priority={priority}
      className={className}
    />
  );
}
