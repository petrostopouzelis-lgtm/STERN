"use client";

import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { updateCare } from "../actions";
import { fill } from "../_lib/dictionary";
import Field from "./Field";
import Icon from "./Icon";
import ImageDrop, { checkImage } from "./ImageDrop";
import Preview from "./Preview";
import RichTextField from "./RichTextField";

const LANGS = ["de", "en"];
const REQUIRED = { de: ["de_title", "de_excerpt"], en: ["en_title", "en_excerpt"] };
const ORDER = ["image", "de_title", "de_excerpt", "en_title", "en_excerpt"];
/* the card button on the site ("Weitere Leistungen" on a service page) */
const CARD_BUTTON = { de: "Mehr erfahren", en: "Read More" };

function initialValues(entry) {
  const values = {};
  for (const l of LANGS) {
    const text = entry[l] || {};
    Object.assign(values, {
      [`${l}_title`]: text.title || "",
      [`${l}_excerpt`]: text.excerpt || "",
      [`${l}_lead`]: text.lead || "",
      [`${l}_body`]: text.body || "",
    });
  }
  return values;
}

/**
 * Edits one of the care service posts (fixed: no address, date or author
 * to set, nothing to add or delete). The current image stays unless a new one
 * is chosen. Text per language in tabs, the preview beside it, the save bar
 * at the bottom. Checked here first and again on the server.
 *   entry: { slug, image, de: { title, excerpt, lead, body }, en: { … } }
 */
export default function CareForm({ entry, pagesOn, t, siteUrl, siteName }) {
  const [state, dispatch, pending] = useActionState(updateCare, null);
  const initial = useMemo(() => initialValues(entry), [entry]);
  const [values, setValues] = useState(initial);
  const [image, setImage] = useState(null); // a new image: { file, url }
  const [tab, setTab] = useState("de");
  const [errors, setErrors] = useState({});
  const [checked, setChecked] = useState(false);
  const [focus, setFocus] = useState(null);
  const [seenState, setSeenState] = useState(state);
  const fileRef = useRef(null);
  const formRef = useRef(null);
  const tf = t.form;
  const tc = t.care;

  const validate = (current = values, file = image?.file) => {
    const found = {};
    const imageError = file ? checkImage(file) : null;
    if (imageError) found.image = imageError;
    for (const l of LANGS) for (const name of REQUIRED[l]) if (!current[name].trim()) found[name] = "required";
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
    setErrors((old) => ({ ...old, image: (file && checkImage(file)) || undefined }));
  };

  const focusFirst = (found) => {
    const first = ORDER.find((name) => found[name]);
    if (!first) return;
    if (first !== "image") setTab(first.slice(0, 2));
    setFocus((old) => ({ name: first, n: (old?.n ?? 0) + 1 }));
  };

  if (state !== seenState) {
    setSeenState(state);
    if (state?.errors) {
      setErrors(state.errors);
      setChecked(true);
      focusFirst(state.errors);
    }
  }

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
    startTransition(() => dispatch(data));
  };

  const shown = checked ? errors : {};
  const missingIn = (l) => REQUIRED[l].filter((name) => !values[name].trim()).length;
  const missingTotal = missingIn("de") + missingIn("en");
  const status = missingTotal
    ? fill(missingTotal === 1 ? tf.statusMissing : tf.statusMissingMany, { n: missingTotal })
    : dirty
      ? tc.statusReady
      : tc.statusUnchanged;
  const field = (name, props) => <Field key={name} name={name} value={values[name]} onChange={set(name)} error={shown[name]} t={t} {...props} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="ad-form">
      <input type="hidden" name="slug" value={entry.slug} />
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
            <ImageDrop
              inputRef={fileRef}
              image={image}
              onChange={onImage}
              error={shown.image}
              t={t}
              current={{ url: entry.image, label: tc.currentImage }}
              rules={tc.imageKeep}
            />
            <div className="ad-basics-fields">
              <div className="ad-field">
                <div className="ad-field-label">
                  <span>{tc.address}</span>
                </div>
                <p className="ad-hint">{pagesOn ? tc.addressHint : tc.addressHintOff}</p>
                <p className="ad-readonly ad-num">/leistungen/{entry.slug}</p>
                <p className="ad-hint ad-num">/en/services/{entry.slug}</p>
              </div>
            </div>
          </div>
        </section>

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
              {field(`${l}_title`, { label: tf.title })}
              {field(`${l}_excerpt`, { type: "textarea", label: tf.excerpt, hint: tc.excerptHint, rows: 3, counter: true })}
              {field(`${l}_lead`, { type: "textarea", label: tf.lead, hint: tc.leadHint, rows: 3, optional: true })}
              <RichTextField name={`${l}_body`} value={values[`${l}_body`]} onChange={set(`${l}_body`)} label={tf.body} hint={tf.bodyHint} optional t={t} />
            </div>
          ))}
        </section>
      </div>

      <aside className="ad-form-side" aria-label={tf.preview}>
        <Preview
          kind="care"
          lang={tab}
          title={values[`${tab}_title`].trim()}
          excerpt={values[`${tab}_excerpt`].trim()}
          imageUrl={image?.url || entry.image}
          slug={entry.slug}
          siteUrl={siteUrl}
          siteName={siteName}
          t={t}
          cardButton={pagesOn ? CARD_BUTTON[tab] : null}
        />
      </aside>

      <div className="ad-savebar">
        <p className={`ad-savebar-status ${missingTotal || !dirty ? "" : "is-ready"}`} aria-live="polite">
          <Icon name={missingTotal || !dirty ? "circle" : "check"} size={16} />
          {status}
        </p>
        <div className="ad-savebar-actions">
          <Link
            href="/admin/care"
            className="ad-button ad-button--secondary"
            onClick={(event) => {
              if (dirty && !window.confirm(tf.leaveWarning)) event.preventDefault();
            }}
          >
            {tf.cancel}
          </Link>
          <button type="submit" className="ad-button" disabled={pending}>
            {pending ? tc.saving : tc.save}
          </button>
        </div>
      </div>
    </form>
  );
}
