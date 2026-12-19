"use client";

import { useLiveContent } from "@/lib/live-content";
import { localizeCare } from "@/lib/localize";
import ServiceCards from "./ServiceCards";

/**
 * ServiceCards with the services from /api/content.php (static build).
 * initial: the seed services, in the page for visitors without JavaScript and
 * shown if the content can't be loaded.
 */
export default function LiveServiceCards({ initial, button, lang }) {
  const { status, care, servicePages } = useLiveContent();
  return <ServiceCards posts={status === "ready" ? localizeCare(care, lang) : initial} button={button} linked={servicePages} lang={lang} pending={status === "loading"} />;
}
