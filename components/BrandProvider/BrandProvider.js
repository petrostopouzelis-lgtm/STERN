"use client";

import { createContext, useContext } from "react";
import { brands, defaultBrandId } from "@/config/brands";

/* The current brand for client components (the layout sets it from the domain).
   Only the id crosses to the browser; the brand data comes from config/brands.js. */
const BrandContext = createContext(defaultBrandId);

export default function BrandProvider({ brandId, children }) {
  return <BrandContext.Provider value={brandId}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  return brands[useContext(BrandContext)] || brands[defaultBrandId];
}
