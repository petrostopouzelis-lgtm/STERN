"use client";

import { useState } from "react";
import Icon from "./Icon";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
export const MAX_IMAGE = 8 * 1024 * 1024;

/** Error code for a chosen file, or null. Same rules as the Server Action. */
export function checkImage(file) {
  if (!file) return "imageMissing";
  if (!IMAGE_TYPES.includes(file.type)) return "imageType";
  if (file.size > MAX_IMAGE) return "imageSize";
  return null;
}

const size = (bytes) => (bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/**
 * Drop zone for the post image: drag a file in or choose one; then the photo
 * in the 3:2 frame of the site's cards, its name and size, replace or remove.
 * The real <input type="file"> stays in the form, so the file is sent with it.
 *   current: { url, label } the image already online (care posts). Shown until
 *            a new file is chosen; removing the new file brings it back.
 *   rules:   the hint under the field, if not the default one
 */
export default function ImageDrop({ inputRef, image, onChange, error, t, current, rules }) {
  const [over, setOver] = useState(false);

  const take = (files) => {
    const file = files?.[0] ?? null;
    if (file && inputRef.current && inputRef.current.files !== files) {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      inputRef.current.files = transfer.files;
    }
    onChange(file);
  };

  const clear = () => {
    if (inputRef.current) inputRef.current.value = "";
    onChange(null);
  };

  return (
    <div className="ad-field ad-image-field">
      <div className="ad-field-label">
        <label htmlFor="image">{t.form.image}</label>
      </div>
      <div
        className={`ad-drop ${over ? "is-over" : ""} ${image || current ? "has-image" : ""} ${error ? "is-invalid" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          take(event.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          id="image"
          name="image"
          type="file"
          accept={IMAGE_TYPES.join(",")}
          className="ad-drop-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "image-rules image-error" : "image-rules"}
          onChange={(event) => take(event.target.files)}
        />
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file not uploaded yet */}
            <img src={image.url} alt="" className="ad-drop-photo" />
            <div className="ad-drop-bar">
              <span className="ad-drop-file">
                <span className="ad-drop-name">{image.file.name}</span>
                <span className="ad-muted ad-num">{size(image.file.size)}</span>
              </span>
              <span className="ad-drop-actions">
                <button type="button" className="ad-button ad-button--secondary ad-button--small" onClick={() => inputRef.current?.click()}>
                  {t.form.imageReplace}
                </button>
                <button type="button" className="ad-iconbutton" onClick={clear} title={t.form.imageRemove}>
                  <Icon name="trash" size={16} />
                  <span className="ad-sr">{t.form.imageRemove}</span>
                </button>
              </span>
            </div>
          </>
        ) : current ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- the image already online, in the admin's frame */}
            <img src={current.url} alt="" className="ad-drop-photo" />
            <div className="ad-drop-bar">
              <span className="ad-drop-file">
                <span className="ad-drop-name">{current.label}</span>
              </span>
              <span className="ad-drop-actions">
                <button type="button" className="ad-button ad-button--secondary ad-button--small" onClick={() => inputRef.current?.click()}>
                  {t.form.imageReplace}
                </button>
              </span>
            </div>
          </>
        ) : (
          <label htmlFor="image" className="ad-drop-empty">
            <span className="ad-drop-icon" aria-hidden="true">
              <Icon name="image" size={24} />
            </span>
            <span className="ad-drop-title">{t.form.imageDrop}</span>
          </label>
        )}
      </div>
      <p id="image-rules" className="ad-hint">
        {rules || t.form.imageRules}
      </p>
      {error && (
        <p id="image-error" className="ad-error">
          {t.errors[error]}
        </p>
      )}
    </div>
  );
}
