"use client";

import { useState } from "react";

/** Image upload with a preview of the chosen file. */
export default function ImageField({ error }) {
  const [preview, setPreview] = useState(null);
  return (
    <div className="admin-field admin-field--wide">
      <label htmlFor="image">Bild / Image *</label>
      <span id="image-hint" className="admin-hint">
        JPG, PNG, WebP oder AVIF, höchstens 8 MB. Querformat (etwa 3:2) passt am besten. / JPG, PNG, WebP or AVIF, max. 8 MB. Landscape (about 3:2) works best.
      </span>
      <input
        id="image"
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "image-hint image-error" : "image-hint"}
        onChange={(event) => {
          const file = event.target.files?.[0];
          setPreview((old) => {
            if (old) URL.revokeObjectURL(old);
            return file ? URL.createObjectURL(file) : null;
          });
        }}
      />
      {error && (
        <span id="image-error" className="admin-error">
          {error}
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file that isn't uploaded yet */}
      {preview && <img src={preview} alt="Vorschau / Preview" className="admin-preview" />}
    </div>
  );
}
