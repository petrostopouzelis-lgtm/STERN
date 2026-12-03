"use client";

import { useActionState } from "react";
import { createNews } from "../actions";
import CommonFields from "./CommonFields";
import Field from "./Field";

const LANGS = [
  { id: "de", name: "Deutsch" },
  { id: "en", name: "English" },
];

export default function NewsForm({ today }) {
  const [state, action, pending] = useActionState(createNews, null);
  const e = state?.errors || {};
  const v = state?.values || {};

  return (
    <form action={action} className="admin-form">
      {state?.errors && (
        <p className="admin-notice admin-notice--danger" role="alert">
          Bitte die markierten Felder prüfen (und das Bild neu wählen). / Please check the marked fields (and choose the image again).
        </p>
      )}
      <CommonFields state={state} today={today} kind="news" />

      {LANGS.map(({ id, name }) => (
        <fieldset key={id} className="admin-fieldset" lang={id}>
          <legend>{name}</legend>
          <Field name={`${id}_title`} label="Titel / Title" defaultValue={v[`${id}_title`]} error={e[`${id}_title`]} required wide />
          <Field
            name={`${id}_excerpt`}
            type="textarea"
            label="Kurzbeschreibung / Summary"
            hint="Auf der News-Karte und für Suchmaschinen (2–3 Sätze). / On the news card and for search engines (2–3 sentences)."
            defaultValue={v[`${id}_excerpt`]}
            error={e[`${id}_excerpt`]}
            required
            wide
          />
          <Field
            name={`${id}_lead`}
            type="textarea"
            label="Einleitung / Intro (optional)"
            hint="Unter dem Titel auf der Beitragsseite. Leer: die Kurzbeschreibung. / Under the title on the post page. Empty: the summary is used."
            defaultValue={v[`${id}_lead`]}
            wide
          />
          <Field
            name={`${id}_body`}
            type="textarea"
            label="Text"
            hint="Eine Leerzeile zwischen Absätzen. / One empty line between paragraphs."
            defaultValue={v[`${id}_body`]}
            rows={12}
            wide
          />
        </fieldset>
      ))}

      <div>
        <button type="submit" className="admin-button" disabled={pending}>
          {pending ? "Speichern … / Saving …" : "Beitrag veröffentlichen / Publish post"}
        </button>
      </div>
    </form>
  );
}
