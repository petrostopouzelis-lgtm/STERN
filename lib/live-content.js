"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_SETTINGS } from "@/config/settings";

/**
 * News, jobs and care services from the host's database, for the static build
 * (the PHP admin writes them, hosting/api/content.php serves them). Loaded once
 * per page: from the copy api/page.php puts into post pages, otherwise from
 * /api/content.php.
 *
 *   const { status, news, jobs, internships, care, servicePages } = useLiveContent();
 *
 * status: "loading" (also in the prerendered page), "ready" or "error"; the
 * lists are empty until it is "ready". servicePages: config/settings.js. Items have both languages (lib/localize.js).
 */

const LOADING = { status: "loading", news: [], jobs: [], internships: [], care: [], ...DEFAULT_SETTINGS };
let state = LOADING;
let started = false;
const listeners = new Set();

const isContent = (data) => [data?.news, data?.jobs, data?.internships, data?.care].every(Array.isArray);

async function read() {
  const embedded = document.getElementById("live-content");
  if (embedded) return JSON.parse(embedded.textContent);
  const response = await fetch("/api/content.php", { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`/api/content.php answered ${response.status}`);
  return response.json();
}

async function load() {
  try {
    const { news, jobs, internships, care, servicePages = DEFAULT_SETTINGS.servicePages } = await read();
    if (!isContent({ news, jobs, internships, care })) throw new Error("unexpected content");
    state = { status: "ready", news, jobs, internships, care, servicePages };
  } catch (error) {
    console.error("The news, jobs and care services could not be loaded:", error);
    state = { ...LOADING, status: "error" };
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  if (!started) {
    started = true;
    load();
  }
  return () => listeners.delete(listener);
}

export function useLiveContent() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => LOADING
  );
}

/** The post's slug from the address ("/aktuelles/<slug>"). Browser only: the page itself is a template. */
export const slugFromAddress = () => decodeURIComponent(window.location.pathname.split("/").filter(Boolean).pop() || "");
