"use client";

import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { slugify } from "@/lib/slug";
import { createJob, createNews } from "../actions";
import { fill } from "../_lib/dictionary";
import Field from "./Field";
import Icon from "./Icon";
import ImageDrop, { checkImage } from "./ImageDrop";
import Preview from "./Preview";

/* Words that appear on the site itself, so they follow the content language
   (the language tab), not the admin's language. */
const SITE_WORDS = {
  de: { cardButton: "Mehr erfahren", s1: "Ihr Profil", s2: "Ihre Aufgaben" },
  en: { cardButton: "Learn More", s1: "Your profile", s2: "Your tasks" },
};
const LANGS = ["de", "en"];

/* while typing an address: lowercase, umlauts spelled out, anything else a hyphen
   (the trailing hyphen stays so "neues-" can be typed; slugify tidies up on send) */
const typingSlug = (value) =>
  value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 80);
const REQUIRED = { de: ["de_title", "de_excerpt"], en: ["en_title", "en_excerpt"] };
/* order for focusing the first error */
const ORDER = ["image", "date", "slug", "contact_email", "de_title", "de_excerpt", "en_title", "en_excerpt"];

function initialValues(kind, today) {
  const values = { date: today, author: "", slug: "" };
  for (const l of LANGS) {
    Object.assign(values, { [`${l}_title`]: "", [`${l}_excerpt`]: "" });
    if (kind === "news") Object.assign(values, { [`${l}_lead`]: "", [`${l}_body`]: "" });
    else
      Object.assign(values, {
        [`${l}_intro`]: "",
        [`${l}_s1_title`]: SITE_WORDS[l].s1,
        [`${l}_s1_items`]: "",
        [`${l}_s2_title`]: SITE_WORDS[l].s2,
        [`${l}_s2_items`]: "",
      });
  }
  if (kind === "jobs") Object.assign(values, { contact_name: "", contact_phone: "", contact_email: "" });
  return values;
}

/**
 * The form for a new news post (kind "news") or job ("jobs"). Shared details
 * and the image on top, the text per language in tabs, a live preview beside
 * it and the publish bar at the bottom. Checked here first and again on the
 * server; the form is never emptied after an error.
 */
export default function EntryForm({ kind, today, t, siteUrl, siteName }) {
  const [state, dispatch, pending] = useActionState(kind === "news" ? createNews : createJob, null);
  const initial = useMemo(() => initialValues(kind, today), [kind, today]);
  const [values, setValues] = useState(initial);
  const [image, setImage] = useState(null); // { file, url }
  const [slugEdited, setSlugEdited] = useState(false);
  const [tab, setTab] = useState("de");
  const [errors, setErrors] = useState({});
  const [checked, setChecked] = useState(false); // show errors only after the first try
  const [focus, setFocus] = useState(null); // { name, n }: the field to focus next
  const [seenState, setSeenState] = useState(state);
  const fileRef = useRef(null);
  const formRef = useRef(null);
  const tf = t.form;

  const slug = slugEdited ? values.slug : slugify(values.en_title || values.de_title);

  /* errors as they stand now (shown once the user has tried to publish) */
  const validate = (current = values, file = image?.file) => {
    const found = {};
    const imageError = checkImage(file);
    if (imageError) found.image = imageError;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(current.date)) found.date = "date";
    for (const l of LANGS) for (const name of REQUIRED[l]) if (!current[name].trim()) found[name] = "required";
    if (current.contact_email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.contact_email.trim())) found.contact_email = "email";
    return found;
  };

  const set = (name) => (event) => {
    const next = { ...values, [name]: event.target.value };
    setValues(next);
    if (checked) setErrors(validate(next));
  };

  const onImage = (file) => {
    setImage((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return file ? { file, url: URL.createObjectURL(file) } : null;
    });
    if (checked || file) setErrors((old) => ({ ...old, image: checkImage(file) || undefined }));
  };

  /* opens the tab of the first error and asks for its field to be focused */
  const focusFirst = (found) => {
    const first = ORDER.find((name) => found[name]);
    if (!first) return;
    const lang = first.startsWith("en_") ? "en" : first.startsWith("de_") ? "de" : null;
    if (lang) setTab(lang);
    setFocus((old) => ({ name: first, n: (old?.n ?? 0) + 1 }));
  };

  /* errors coming back from the server (e.g. the address exists already) */
  if (state !== seenState) {
    setSeenState(state);
    if (state?.errors) {
      setErrors(state.errors);
      setChecked(true);
      if (state.errors.slug && !slugEdited) {
        setValues((old) => ({ ...old, slug: slugify(old.en_title || old.de_title) }));
        setSlugEdited(true);
      }
      focusFirst(state.errors);
    }
  }

  /* move focus once the field's tab is shown */
  useEffect(() => {
    if (!focus) return;
    const element = formRef.current?.elements.namedItem(focus.name);
    element?.focus?.({ preventScroll: true });
    element?.scrollIntoView?.({ block: "center", behavior: "smooth" });
  }, [focus]);

  const dirty = Boolean(image) || Object.keys(initial).some((key) => values[key] !== initial[key]);
  useEffect(() => {
    if (!dirty || pending) return;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, pending]);

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    setChecked(true);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirst(found);
      return;
    }
    const data = new FormData(event.currentTarget);
    data.set("slug", slugify(slug));
    startTransition(() => dispatch(data));
  };

  const shown = checked ? errors : {};
  const missingIn = (l) => REQUIRED[l].filter((name) => !values[name].trim()).length;
  const missingTotal = missingIn("de") + missingIn("en") + (image ? 0 : 1);
  const status = missingTotal === 0 ? tf.statusReady : fill(missingTotal === 1 ? tf.statusMissing : tf.statusMissingMany, { n: missingTotal });
  const base = kind === "news" ? { de: "/aktuelles/", en: "/en/news/" } : { de: "/karriere/", en: "/en/careers/" };
  const field = (name, props) => <Field key={name} name={name} value={values[name]} onChange={set(name)} error={shown[name]} t={t} {...props} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="ad-form">
      <div className="ad-form-main">
        {checked && Object.values(errors).some(Boolean) && (
          <div className="ad-notice ad-notice--danger" role="alert">
            <Icon name="alert" size={18} />
            <p>{t.errors.summary}</p>
          </div>
        )}

        <section className="ad-panel ad-formsec" aria-labelledby="sec-basics">
          <h2 id="sec-basics" className="ad-panel-title">
            {tf.basics}
          </h2>
          <div className="ad-basics">
            <ImageDrop inputRef={fileRef} image={image} onChange={onImage} error={shown.image} t={t} />
            <div className="ad-basics-fields">
              {field("date", { type: "date", label: tf.date, hint: tf.dateHint, max: "2100-12-31" })}
              {field("author", { label: tf.author, hint: tf.authorHint, optional: true, autoComplete: "name" })}
              <div className="ad-field">
                <div className="ad-field-label">
                  <label htmlFor="slug">{tf.slug}</label>
                </div>
                <p id="slug-hint" className="ad-hint">
                  {tf.slugHint}
                </p>
                <div className={`ad-affix ${shown.slug ? "is-invalid" : ""}`}>
                  <span className="ad-affix-pre" aria-hidden="true">
                    {base.de}
                  </span>
                  <input
                    id="slug"
                    name="slug"
                    value={slug}
                    onChange={(event) => {
                      setSlugEdited(true);
                      setValues((old) => ({ ...old, slug: typingSlug(event.target.value) }));
                      if (shown.slug) setErrors((old) => ({ ...old, slug: undefined }));
                    }}
                    aria-invalid={shown.slug ? true : undefined}
                    aria-describedby={shown.slug ? "slug-hint slug-error" : "slug-hint"}
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
                <p className="ad-hint ad-num">
                  {base.en}
                  {slug || "…"}
                </p>
                {shown.slug && (
                  <p id="slug-error" className="ad-error">
                    {t.errors[shown.slug]}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {kind === "jobs" && (
          <section className="ad-panel ad-formsec" aria-labelledby="sec-contact">
            <div className="ad-formsec-head">
              <h2 id="sec-contact" className="ad-panel-title">
                {tf.contact}
              </h2>
              <p className="ad-hint">{tf.contactHint}</p>
            </div>
            <div className="ad-grid-3">
              {field("contact_name", { label: tf.contactName, hint: tf.contactNameHint, autoComplete: "off" })}
              {field("contact_phone", { type: "tel", label: tf.contactPhone, hint: "0176 …", autoComplete: "off" })}
              {field("contact_email", { type: "email", label: tf.contactEmail, hint: "name@…", autoComplete: "off" })}
            </div>
          </section>
        )}

        <section className="ad-panel ad-formsec" aria-labelledby="sec-text">
          <div className="ad-formsec-head ad-formsec-head--row">
            <h2 id="sec-text" className="ad-panel-title">
              {tf.text}
            </h2>
            <div className="ad-langtabs" role="tablist" aria-label={tf.text}>
              {LANGS.map((l) => {
                const missing = missingIn(l);
                const bad = REQUIRED[l].some((name) => shown[name]);
                return (
                  <button
                    key={l}
                    type="button"
                    role="tab"
                    id={`tab-${l}`}
                    aria-selected={tab === l}
                    aria-controls={`panel-${l}`}
                    className={`ad-langtab ${bad ? "is-invalid" : ""}`}
                    onClick={() => setTab(l)}
                  >
                    {l === "de" ? tf.langDe : tf.langEn}
                    <span className={`ad-langtab-state ${missing ? "" : "is-done"}`}>
                      {missing ? fill(missing === 1 ? tf.langMissing : tf.langMissingMany, { n: missing }) : <Icon name="check" size={14} />}
                      {!missing && <span className="ad-sr">{tf.langDone}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {LANGS.map((l) => (
            <div key={l} id={`panel-${l}`} role="tabpanel" aria-labelledby={`tab-${l}`} hidden={tab !== l} lang={l} className="ad-textfields">
              {field(`${l}_title`, kind === "news" ? { label: tf.title } : { label: tf.jobTitle, hint: tf.jobTitleHint })}
              {field(`${l}_excerpt`, { type: "textarea", label: tf.excerpt, hint: tf.excerptHint, rows: 3, counter: true })}
              {kind === "news" ? (
                <>
                  {field(`${l}_lead`, { type: "textarea", label: tf.lead, hint: tf.leadHint, rows: 3, optional: true })}
                  {field(`${l}_body`, { type: "textarea", label: tf.body, hint: tf.bodyHint, rows: 12, optional: true })}
                </>
              ) : (
                <>
                  {field(`${l}_intro`, { type: "textarea", label: tf.intro, hint: tf.introHint, rows: 4, optional: true })}
                  <div className="ad-grid-2">
                    {[1, 2].map((n) => (
                      <fieldset key={n} className="ad-subsection">
                        <legend>{n === 1 ? tf.section1 : tf.section2}</legend>
                        {field(`${l}_s${n}_title`, { label: tf.sectionTitle })}
                        {field(`${l}_s${n}_items`, { type: "textarea", label: tf.sectionItems, hint: tf.sectionItemsHint, rows: 6, optional: true })}
                      </fieldset>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </section>
      </div>

      <aside className="ad-form-side" aria-label={tf.preview}>
        <Preview
          kind={kind}
          lang={tab}
          title={values[`${tab}_title`].trim()}
          excerpt={values[`${tab}_excerpt`].trim()}
          author={values.author.trim()}
          date={values.date}
          imageUrl={image?.url}
          slug={slug}
          siteUrl={siteUrl}
          siteName={siteName}
          t={t}
          cardButton={SITE_WORDS[tab].cardButton}
        />
      </aside>

      <div className="ad-savebar">
        <p className={`ad-savebar-status ${missingTotal ? "" : "is-ready"}`} aria-live="polite">
          <Icon name={missingTotal ? "circle" : "check"} size={16} />
          {status}
        </p>
        <div className="ad-savebar-actions">
          <Link
            href={kind === "news" ? "/admin/news" : "/admin/careers"}
            className="ad-button ad-button--secondary"
            onClick={(event) => {
              if (dirty && !window.confirm(tf.leaveWarning)) event.preventDefault();
            }}
          >
            {tf.cancel}
          </Link>
          <button type="submit" className="ad-button" disabled={pending}>
            {pending ? tf.publishing : tf.publish}
          </button>
        </div>
      </div>
    </form>
  );
}
