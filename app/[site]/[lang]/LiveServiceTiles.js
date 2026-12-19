"use client";

import { useLiveContent } from "@/lib/live-content";
import ServiceTiles from "./ServiceTiles";

/** ServiceTiles that follow the switch in the PHP admin (static build). */
export default function LiveServiceTiles(props) {
  return <ServiceTiles {...props} linked={useLiveContent().servicePages} />;
}
