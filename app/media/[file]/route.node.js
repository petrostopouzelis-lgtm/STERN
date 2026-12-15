import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/store";

/* Images uploaded in /admin (data/uploads), served at /media/<file>. Files added
   to public/ after the build are not served by Next.js, so uploads live here. */

const TYPES = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" };

export async function GET(request, { params }) {
  const { file } = await params;
  const name = path.basename(file);
  const type = TYPES[name.split(".").pop()?.toLowerCase()];
  if (name !== file || !type) return new Response("Not found", { status: 404 });

  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(data, {
      headers: {
        "Content-Type": type,
        // file names are unique (slug + time), so they never change
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
