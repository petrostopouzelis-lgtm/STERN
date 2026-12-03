"use client";

import { useActionState } from "react";
import { createJob } from "../actions";
import CommonFields from "./CommonFields";
import Field from "./Field";

/* default section titles: the ones on the existing job post (Figma) */
const LANGS = [
  { id: "de", name: "Deutsch", s1: "Ihr Profil", s2: "Ihre Aufgaben" },
  { id: "en", name: "English", s1: "Your profile", s2: "Your tasks" },
];

export default function JobForm({ today }) {
  const [state, action, pending] = useActionState(createJob, null);
  const e = state?.errors || {};
  const v = state?.values || {};

  return (
    <form action={action} className="admin-form">
      {state?.errors && (
        <p className="admin-notice admin-notice--danger" role="alert">
          Bitte die markierten Felder prüfen (und das Bild neu wählen). / Please check the marked fields (and choose the image again).
        </p>
      )}
      <CommonFields state={state} today={today} kind="jobs" />

      <fieldset className="admin-fieldset">
        <legend>Ansprechpartner/in / Contact person (optional)</legend>
        <Field name="contact_name" label="Name" hint="z. B. „Frau Renata Gavrylenko“" defaultValue={v.contact_name} />
        <Field name="contact_phone" type="tel" label="Telefon / Phone" defaultValue={v.contact_phone} />
        <Field name="contact_email" type="email" label="E-Mail" defaultValue={v.contact_email} />
        <p className="admin-hint admin-field--wide">Firmenname und Adresse kommen aus den Firmendaten. / Company name and address are added automatically.</p>
      </fieldset>

      {LANGS.map(({ id, name, s1, s2 }) => (
        <fieldset key={id} className="admin-fieldset" lang={id}>
          <legend>{name}</legend>
          <Field name={`${id}_title`} label="Stellentitel / Job title" hint="z. B. „Pflegefachkraft (m/w/d)“" defaultValue={v[`${id}_title`]} error={e[`${id}_title`]} required wide />
          <Field
            name={`${id}_excerpt`}
            type="textarea"
            label="Kurzbeschreibung / Summary"
            hint="Auf der Stellenkarte, unter dem Titel und für Suchmaschinen. / On the job card, under the title and for search engines."
            defaultValue={v[`${id}_excerpt`]}
            error={e[`${id}_excerpt`]}
            required
            wide
          />
          <Field
            name={`${id}_intro`}
            type="textarea"
            label="Einleitung / Intro"
            hint="Eine Leerzeile zwischen Absätzen. / One empty line between paragraphs."
            defaultValue={v[`${id}_intro`]}
            wide
          />
          <Field name={`${id}_s1_title`} label="Abschnitt 1 Titel / Section 1 title" defaultValue={v[`${id}_s1_title`] ?? s1} />
          <Field name={`${id}_s2_title`} label="Abschnitt 2 Titel / Section 2 title" defaultValue={v[`${id}_s2_title`] ?? s2} />
          <Field
            name={`${id}_s1_items`}
            type="textarea"
            label="Abschnitt 1 Punkte / Section 1 points"
            hint="Ein Punkt pro Zeile. / One point per line."
            defaultValue={v[`${id}_s1_items`]}
          />
          <Field
            name={`${id}_s2_items`}
            type="textarea"
            label="Abschnitt 2 Punkte / Section 2 points"
            hint="Ein Punkt pro Zeile. / One point per line."
            defaultValue={v[`${id}_s2_items`]}
          />
        </fieldset>
      ))}

      <div>
        <button type="submit" className="admin-button" disabled={pending}>
          {pending ? "Speichern … / Saving …" : "Stelle veröffentlichen / Publish job"}
        </button>
      </div>
    </form>
  );
}
