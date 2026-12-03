"use client";

import Field from "./Field";
import ImageField from "./ImageField";

/** Image, date, author and URL: the same on news posts and jobs. */
export default function CommonFields({ state, today, kind }) {
  const e = state?.errors || {};
  const v = state?.values || {};
  const base = kind === "news" ? "/aktuelles/ … /en/news/" : "/karriere/ … /en/careers/";
  return (
    <fieldset className="admin-fieldset">
      <legend>Allgemein / General</legend>
      <ImageField error={e.image} />
      <Field
        name="date"
        type="date"
        label="Datum / Date"
        hint="Auch ein älteres Datum ist möglich; die Liste ist nach Datum sortiert. / Older dates are fine; lists are sorted by date."
        defaultValue={v.date ?? today}
        error={e.date}
        required
      />
      <Field name="author" label="Autor / Author" hint="Erscheint als „Von …“ / Shown as “By …”" defaultValue={v.author} error={e.author} />
      <Field
        name="slug"
        label="Adresse / URL (optional)"
        hint={`Leer lassen: wird aus dem englischen Titel erstellt (${base}<adresse>). / Leave empty to build it from the English title.`}
        defaultValue={v.slug}
        error={e.slug}
        wide
      />
    </fieldset>
  );
}
