/**
 * The PHP admin's behaviour, as the Node admin's components (app/admin/_components): the phone
 * menu, the "Delete?" window, the lists' tabs and search, and in the form the language tabs, the
 * text editor, the image, the address made from the title, the preview, the checks before
 * sending and the save bar. PHP checks everything again.
 *
 * rich-text.js and slug.js are copies of lib/ (scripts/build-static.mjs).
 */
import { normalizeRichText, richTextHtml } from "./rich-text.js";
import { slugify } from "./slug.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const fill = (text, values = {}) => String(text).replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
/** Trusted markup made by PHP (icons) as nodes. */
const markup = (html) => document.createRange().createContextualFragment(html);

/* ---------- phone menu (MobileNav.js): the sidebar as a full-screen sheet ---------- */

const menu = $("[data-menu]");
if (menu) {
  const words = JSON.parse(menu.dataset.menu);
  const setOpen = (open) => {
    const [label, icon] = words[open ? "close" : "menu"];
    menu.setAttribute("aria-expanded", open);
    menu.replaceChildren(markup(icon), Object.assign(document.createElement("span"), { className: "ad-sr", textContent: label }));
    document.documentElement.toggleAttribute("data-nav-open", open);
  };
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  window.addEventListener("keydown", (event) => event.key === "Escape" && menu.getAttribute("aria-expanded") === "true" && setOpen(false));
}

/* ---------- notices: the close button ---------- */

for (const close of $$("[data-dismiss]"))
  close.addEventListener("click", (event) => {
    event.preventDefault();
    close.closest(".ad-notice").remove();
  });

/* ---------- "Delete?" (ConfirmDialog.js) ---------- */

for (const form of $$("form[data-confirm]")) {
  let confirmed = false;
  form.addEventListener("submit", (event) => {
    if (confirmed) return;
    event.preventDefault();
    confirmDelete(JSON.parse(form.dataset.confirm), () => {
      confirmed = true;
      form.requestSubmit();
    });
  });
}

function confirmDelete(words, onConfirm) {
  const dialog = document.createElement("dialog");
  dialog.className = "ad-dialog";
  dialog.setAttribute("aria-labelledby", "confirm-dialog-title");
  const body = document.createElement("div");
  body.className = "ad-dialog-body";
  const icon = document.createElement("div");
  icon.className = "ad-dialog-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.append(markup('<svg class="ad-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10.5 10.5v6M13.5 10.5v6"/></svg>'));
  const title = Object.assign(document.createElement("h2"), { id: "confirm-dialog-title", className: "ad-dialog-title", textContent: words.title });
  const text = Object.assign(document.createElement("p"), { className: "ad-dialog-text", textContent: words.text });
  const actions = Object.assign(document.createElement("div"), { className: "ad-dialog-actions" });
  const cancel = Object.assign(document.createElement("button"), { type: "button", className: "ad-button ad-button--secondary", textContent: words.cancel });
  const confirm = Object.assign(document.createElement("button"), { type: "button", className: "ad-button ad-button--danger", textContent: words.confirm });
  cancel.addEventListener("click", () => dialog.close());
  confirm.addEventListener("click", () => {
    confirm.disabled = true;
    confirm.textContent = words.working;
    onConfirm();
  });
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  dialog.addEventListener("close", () => dialog.remove());
  actions.append(cancel, confirm);
  body.append(icon, title, text, actions);
  dialog.append(body);
  document.body.append(dialog);
  dialog.showModal();
  confirm.focus();
}

/* ---------- lists (ItemTable.js): tabs all / own / mockups, and a search ---------- */

for (const table of $$("[data-table]")) {
  const rows = $$("tbody tr[data-text]", table);
  const tabs = $$("[data-tab]", table);
  const search = $("[data-search]", table);
  const count = $("[data-count]", table);
  const empty = $("[data-empty]", table);
  let tab = "all";

  const update = () => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const mock = row.dataset.mock === "1";
      const visible = (tab === "all" || (tab === "mock" ? mock : !mock)) && (!query || row.dataset.text.includes(query));
      row.hidden = !visible;
      shown += visible;
    }
    count.textContent = fill(count.dataset.count, { n: shown, total: rows.length });
    const cell = empty.firstElementChild;
    cell.textContent = search.value.trim() ? fill(cell.dataset.emptyFilter, { q: search.value.trim() }) : cell.dataset.emptyTab;
    empty.hidden = shown > 0;
  };
  for (const button of tabs)
    button.addEventListener("click", () => {
      tab = button.dataset.tab;
      for (const other of tabs) other.setAttribute("aria-selected", other === button);
      update();
    });
  search.addEventListener("input", update);
}

/* ---------- login (LoginForm.js): show the password, "Checking …" ---------- */

for (const toggle of $$("[data-reveal]")) {
  const input = document.getElementById(toggle.getAttribute("aria-controls"));
  const words = JSON.parse(toggle.dataset.reveal);
  toggle.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", show);
    toggle.title = words[show ? "hide" : "show"][0];
    toggle.replaceChildren(markup(words[show ? "hide" : "show"][1]), Object.assign(document.createElement("span"), { className: "ad-sr", textContent: toggle.title }));
  });
}
for (const button of $$("form:not([data-entry]) button[data-working]"))
  button.form.addEventListener("submit", () => {
    button.disabled = true;
    button.textContent = button.dataset.working;
  });

/* ---------- the form for a post, job, internship or service (EntryForm.js, CareForm.js) ---------- */

const form = $("form[data-entry]");
if (form) entryForm(form);

function entryForm(form) {
  const texts = JSON.parse(form.dataset.entry);
  const { kind, editing } = texts;
  const care = kind === "care";
  const LANGS = ["de", "en"];
  const REQUIRED = { de: ["de_title", "de_excerpt"], en: ["en_title", "en_excerpt"] };
  // order for focusing the first error
  const ORDER = ["image", "date", "slug", "contact_email", "de_title", "de_excerpt", "en_title", "en_excerpt"];
  const field = (name) => form.elements.namedItem(name);
  const value = (name) => field(name)?.value ?? "";

  let checked = texts.sent; // errors are shown once the form has been sent
  let errors = { ...texts.sentErrors }; // as PHP found them, until the next change
  let tab = $('[role="tab"][aria-selected="true"]', form)?.dataset.lang || "de";
  let chosen = null; // a newly chosen image: { file, url }

  /* --- the editor first, so its stored text is what the form starts with --- */
  $$("textarea[data-rich]", form).forEach(editor);
  const initial = new Map($$("input, textarea", form).filter((one) => one.name && one.type !== "file" && one.type !== "hidden").map((one) => [one.name, one.value]));
  const dirty = () => texts.sent || Boolean(chosen) || [...initial].some(([name, start]) => value(name) !== start);

  /* --- language tabs --- */
  const tabs = $$('[role="tab"]', form);
  const showTab = (lang) => {
    tab = lang;
    for (const button of tabs) button.setAttribute("aria-selected", button.dataset.lang === lang);
    for (const l of LANGS) $(`#panel-${l}`, form).hidden = l !== lang;
    preview();
  };
  for (const button of tabs) button.addEventListener("click", () => showTab(button.dataset.lang));

  /* --- what is checked here (the server checks again) --- */
  const checkImage = (file) => {
    if (!file) return editing ? null : "imageMissing";
    return ["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type) ? null : "imageType";
  };
  const validate = () => {
    const found = {};
    const imageError = checkImage(chosen?.file);
    if (imageError) found.image = imageError;
    if (!care && !/^\d{4}-\d{2}-\d{2}$/.test(value("date"))) found.date = "date";
    for (const l of LANGS) for (const name of REQUIRED[l]) if (!value(name).trim()) found[name] = "required";
    const email = value("contact_email").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.contact_email = "email";
    return found;
  };

  /** Shows one field's error under it, or takes it away. */
  const showError = (name, code) => {
    const control = name === "image" ? $("#image", form) : field(name);
    if (!control) return;
    const box = control.closest(".ad-field");
    let message = $(`#${name}-error`, box);
    const described = (control.getAttribute("aria-describedby") || "").split(" ").filter((id) => id && id !== `${name}-error`);
    if (code) {
      if (!message) {
        message = Object.assign(document.createElement("p"), { id: `${name}-error`, className: "ad-error" });
        const foot = $(".ad-field-foot", box);
        if (foot) foot.firstElementChild.replaceWith(message);
        else if (name === "image") $("#image-rules", box).after(message);
        else if (name === "slug") $("[data-slug-en]", box).after(message);
        else {
          const newFoot = Object.assign(document.createElement("div"), { className: "ad-field-foot" });
          newFoot.append(message);
          box.append(newFoot);
        }
      }
      message.textContent = texts.errors[code] ?? code;
      described.push(`${name}-error`);
      control.setAttribute("aria-invalid", "true");
    } else {
      const foot = message?.parentElement;
      if (foot?.classList.contains("ad-field-foot")) {
        if ($(".ad-counter", foot)) message.replaceWith(document.createElement("span"));
        else foot.remove();
      } else message?.remove();
      control.removeAttribute("aria-invalid");
    }
    if (described.length) control.setAttribute("aria-describedby", described.join(" "));
    else control.removeAttribute("aria-describedby");
    (name === "image" ? $("[data-drop]", form) : name === "slug" ? control.closest(".ad-affix") : null)?.classList.toggle("is-invalid", Boolean(code));
  };

  const showErrors = () => {
    for (const name of new Set([...ORDER, ...Object.keys(errors)])) showError(name, errors[name]);
    let summary = $("[data-summary]", form);
    if (Object.values(errors).some(Boolean)) {
      if (!summary) {
        summary = markup(`<div class="ad-notice ad-notice--danger" role="alert" data-summary>${texts.icons.alert}<p></p></div>`).firstElementChild;
        $("p", summary).textContent = texts.errors.summary;
        $(".ad-form-main", form).prepend(summary);
      }
    } else summary?.remove();
  };

  /* --- the tabs' "2 missing" / ✓ and the save bar --- */
  const missingIn = (l) => REQUIRED[l].filter((name) => !value(name).trim()).length;
  const status = $("[data-status]", form);
  const states = () => {
    for (const button of tabs) {
      const l = button.dataset.lang;
      const missing = missingIn(l);
      const state = $(".ad-langtab-state", button);
      state.classList.toggle("is-done", !missing);
      if (missing) state.textContent = fill(missing === 1 ? texts.form.langMissing : texts.form.langMissingMany, { n: missing });
      else state.replaceChildren(markup(texts.icons.check), Object.assign(document.createElement("span"), { className: "ad-sr", textContent: texts.form.langDone }));
      button.classList.toggle("is-invalid", checked && REQUIRED[l].some((name) => errors[name]));
    }
    const missing = missingIn("de") + missingIn("en") + (chosen || editing ? 0 : 1);
    const changed = dirty();
    const words = care ? texts.care : texts.form;
    const text = missing
      ? fill(missing === 1 ? texts.form.statusMissing : texts.form.statusMissingMany, { n: missing })
      : care
        ? changed ? words.statusReady : words.statusUnchanged
        : editing && !changed
          ? texts.form.statusUnchanged
          : editing
            ? texts.form.statusSave
            : texts.form.statusReady;
    const ready = !missing && changed;
    status.classList.toggle("is-ready", ready);
    status.replaceChildren(markup(ready ? texts.icons.checkBig : texts.icons.circle), text);
  };

  /* --- the summary's counter --- */
  const counters = () => {
    for (const counter of $$("[data-counter]", form)) {
      const length = $("textarea", counter.closest(".ad-field")).value.length;
      counter.textContent = counter.dataset.counter.replace("{n}", length);
      counter.classList.toggle("is-over", length > 160);
    }
  };

  /* --- the address follows the title until it is changed by hand --- */
  const address = $("[data-slug]", form);
  const english = $("[data-slug-en]", form);
  let ownAddress = address ? address.value !== "" && texts.sent : false;
  const addressFromTitle = () => {
    if (!address || ownAddress) return;
    address.value = slugify(value("en_title") || value("de_title"));
  };
  if (address) {
    address.addEventListener("input", () => {
      ownAddress = true;
      // while typing: lowercase, umlauts spelled out, anything else a hyphen (EntryForm.js)
      const typed = address.value.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9-]+/g, "-").replace(/^-+/, "").slice(0, 80);
      if (typed !== address.value) address.value = typed;
      if (errors.slug) {
        delete errors.slug;
        showError("slug", null);
      }
    });
    address.addEventListener("change", () => (address.value = slugify(address.value)));
  }
  const currentSlug = () => (address ? address.value : texts.slug) || "";

  /* --- the preview (Preview.js) --- */
  const box = $("[data-preview]", form);
  const site = JSON.parse(box.dataset.preview);
  const p = (name) => $(`[data-p="${name}"]`, box);
  const longDate = (iso, lang) =>
    /^\d{4}-\d{2}-\d{2}$/.test(iso || "")
      ? new Intl.DateTimeFormat(lang === "en" ? "en-US" : "de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso))
      : "";
  // the meta description: whole words up to 160 characters (lib/seo.js describe)
  const snippet = (text) => {
    const clean = text.replace(/\s+/g, " ").trim();
    return clean.length <= 160 ? clean : `${clean.slice(0, 157).replace(/\s+\S*$/, "")} …`;
  };
  function preview() {
    const words = site.words[tab];
    const title = value(`${tab}_title`).trim();
    const excerpt = value(`${tab}_excerpt`).trim();
    const author = care ? "" : value("author").trim();
    const date = care ? "" : value("date");
    p("lang").textContent = tab.toUpperCase();
    p("card").lang = tab;
    p("serp").lang = tab;

    const image = chosen?.url || $("[data-drop]", form).dataset.current;
    p("image").hidden = !image;
    if (image) p("image").src = image;
    p("noimage").hidden = Boolean(image);
    p("tag").hidden = !words.tag;
    p("tag").textContent = words.tag || "";
    p("button").hidden = !words.button;
    p("button").textContent = words.button || "";

    p("title").textContent = title || site.emptyTitle;
    p("title").classList.toggle("ad-preview-placeholder", !title);
    const meta = p("meta");
    meta.replaceChildren();
    if (author) meta.append(Object.assign(document.createElement("span"), { textContent: author }));
    if (author && date) {
      const dot = Object.assign(document.createElement("span"), { textContent: "•" });
      dot.setAttribute("aria-hidden", "true");
      meta.append(dot);
    }
    if (date) meta.append(Object.assign(document.createElement("time"), { dateTime: date, textContent: longDate(date, tab) }));
    meta.hidden = !author && !date;
    p("excerpt").textContent = excerpt || site.emptyExcerpt;
    p("excerpt").classList.toggle("ad-preview-placeholder", !excerpt);

    const path = `${words.path}/${currentSlug() || "…"}`;
    p("url").textContent = `${site.host} › ${path.split("/").join(" › ")}`;
    p("serpTitle").textContent = `${title || site.emptyTitle} | STERN`;
    p("serpText").replaceChildren();
    if (date) p("serpText").append(Object.assign(document.createElement("span"), { className: "ad-muted", textContent: `${longDate(date, tab)} · ` }));
    p("serpText").append(snippet(excerpt || site.emptyExcerpt));
    if (english) english.textContent = english.dataset.slugEn + (currentSlug() || "…");
  }

  /* --- the image (ImageDrop.js); large photos are made smaller before sending (hosts limit a form's size) --- */
  imageField();

  function imageField() {
    const input = $("#image", form);
    const zone = $("[data-drop]", form);
    const submit = $('.ad-savebar button[type="submit"]', form);
    const size = (bytes) => (bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
    const button = (className, text, onClick) => {
      const one = Object.assign(document.createElement("button"), { type: "button", className });
      one.append(typeof text === "string" ? text : text);
      one.addEventListener("click", onClick);
      return one;
    };
    const choose = () => input.click();

    // what the drop zone shows: the new picture, the one online, or the invitation to choose one
    const draw = () => {
      for (const child of [...zone.children]) if (child !== input) child.remove();
      const url = chosen?.url || zone.dataset.current;
      zone.classList.toggle("has-image", Boolean(url));
      if (!url) {
        const empty = markup(`<label for="image" class="ad-drop-empty"><span class="ad-drop-icon" aria-hidden="true">${texts.icons.image}</span><span class="ad-drop-title"></span></label>`);
        $(".ad-drop-title", empty).textContent = texts.form.imageDrop;
        zone.append(empty);
        return;
      }
      const photo = Object.assign(document.createElement("img"), { src: url, alt: "", className: "ad-drop-photo" });
      const bar = Object.assign(document.createElement("div"), { className: "ad-drop-bar" });
      const file = Object.assign(document.createElement("span"), { className: "ad-drop-file" });
      const name = Object.assign(document.createElement("span"), { className: "ad-drop-name", textContent: chosen ? chosen.file.name : texts.care.currentImage });
      file.append(name);
      if (chosen) file.append(Object.assign(document.createElement("span"), { className: "ad-muted ad-num", textContent: size(chosen.file.size) }));
      const actions = Object.assign(document.createElement("span"), { className: "ad-drop-actions" });
      actions.append(button("ad-button ad-button--secondary ad-button--small", texts.form.imageReplace, choose));
      if (chosen) {
        const remove = button("ad-iconbutton", markup(texts.icons.trash), () => {
          input.value = "";
          take(null);
        });
        remove.title = texts.form.imageRemove;
        remove.append(Object.assign(document.createElement("span"), { className: "ad-sr", textContent: texts.form.imageRemove }));
        actions.append(remove);
      }
      bar.append(file, actions);
      zone.append(photo, bar);
    };

    const put = (file) => {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      input.files = transfer.files;
    };
    const take = async (file) => {
      if (chosen) URL.revokeObjectURL(chosen.url);
      chosen = file ? { file, url: URL.createObjectURL(file) } : null;
      draw();
      if (checked || file) {
        const code = checkImage(file);
        if (code) errors.image = code;
        else delete errors.image;
        showError("image", code);
        if (checked) showErrors();
      }
      changed();
      if (!file) return;
      submit.disabled = true;
      const smaller = await shrink(file).catch(() => null); // not a picture the browser knows: PHP decides
      if (smaller && input.files[0] === file) put(smaller);
      submit.disabled = false;
    };

    input.addEventListener("change", () => take(input.files[0] ?? null));
    for (const type of ["dragover", "dragleave", "drop"])
      zone.addEventListener(type, (event) => {
        event.preventDefault();
        zone.classList.toggle("is-over", type === "dragover");
      });
    zone.addEventListener("drop", (event) => {
      const [file] = event.dataTransfer.files;
      if (!file) return;
      put(file);
      take(file);
    });
    $("[data-choose]", zone)?.addEventListener("click", choose);
  }

  /* --- everything that follows a change --- */
  function changed(revalidate = true) {
    addressFromTitle();
    if (checked && revalidate) {
      // kept until fixed: a taken address, and an image PHP could not take while no other is chosen
      const keep = {};
      if (errors.slug && address) keep.slug = errors.slug;
      if (errors.image && !chosen) keep.image = errors.image;
      errors = { ...validate(), ...keep };
      showErrors();
    }
    counters();
    states();
    preview();
  }
  form.addEventListener("input", () => changed());
  form.addEventListener("change", () => changed());
  changed(false);

  /** Opens the tab of the first error and puts the cursor there. */
  const focusFirst = () => {
    const first = ORDER.find((name) => errors[name]);
    if (!first) return;
    const lang = first.startsWith("en_") ? "en" : first.startsWith("de_") ? "de" : null;
    if (lang) showTab(lang);
    const element = first === "image" ? $("#image", form) : $(`#${first}-editor`, form) || field(first);
    element?.focus?.({ preventScroll: true });
    (first === "image" ? $("[data-drop]", form) : element)?.scrollIntoView?.({ block: "center", behavior: "smooth" });
  };

  /* --- sending --- */
  let sending = false;
  form.addEventListener("submit", (event) => {
    checked = true;
    errors = validate();
    showErrors();
    states();
    if (Object.keys(errors).length) {
      event.preventDefault();
      focusFirst();
      return;
    }
    sending = true;
    const button = $('.ad-savebar button[type="submit"]', form);
    button.disabled = true;
    button.textContent = button.dataset.working;
  });

  // questions before something is lost
  window.addEventListener("beforeunload", (event) => {
    if (!sending && dirty()) event.preventDefault();
  });
  $("[data-cancel]", form)?.addEventListener("click", (event) => {
    if (dirty() && !window.confirm(texts.form.leaveWarning)) event.preventDefault();
    else sending = true; // already asked
  });
}

const MAX_SIDE = 2000; // as IMAGE_SIDE in api/lib/upload.php

async function shrink(file) {
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
  if (scale === 1 && file.size < 1024 * 1024 && file.type !== "image/avif") return null;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
  const type = file.type === "image/png" ? "image/png" : "image/jpeg";
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, 0.9));
  return blob && new File([blob], file.name, { type });
}

/* ---------- text editor: as app/admin/_components/RichTextField.js ---------- */

const BLOCKS = new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE"]);
const MARKS = new Set(["B", "STRONG", "MARK"]);

/* one line of text; bold = highlighted (==…==), spaces kept outside the markers */
function inline(node, marked = false) {
  // typed "==" would read as a marker: kept as one "="
  if (node.nodeType === Node.TEXT_NODE) return node.textContent.replace(/\n/g, " ").replace(/={2,}/g, "=");
  if (node.nodeType !== Node.ELEMENT_NODE) return "";
  if (node.tagName === "BR") return " ";
  const inner = [...node.childNodes].map((child) => inline(child, marked || MARKS.has(node.tagName))).join("");
  if (!MARKS.has(node.tagName) || marked) return inner;
  const [, before, words, after] = inner.match(/^(\s*)(.*?)(\s*)$/s);
  return words ? `${before}==${words}==${after}` : inner;
}

function toText(root) {
  const blocks = [];
  let loose = ""; // text sitting directly in the editor (no paragraph around it)
  const flush = () => {
    if (loose.trim()) blocks.push(loose);
    loose = "";
  };
  const walk = (parent) => {
    for (const node of parent.childNodes) {
      const tag = node.nodeType === Node.ELEMENT_NODE ? node.tagName : "";
      if (!BLOCKS.has(tag)) {
        loose += inline(node);
        continue;
      }
      flush();
      if (/^H\d$/.test(tag)) blocks.push(`## ${inline(node)}`);
      else if (tag === "UL" || tag === "OL")
        blocks.push(
          $$("li", node)
            .map((li) => `- ${inline(li)}`)
            .filter((line) => line.trim() !== "-")
            .join("\n")
        );
      else if ([...node.children].some((child) => BLOCKS.has(child.tagName))) walk(node);
      else blocks.push(inline(node));
    }
    flush();
  };
  walk(root);
  return normalizeRichText(blocks.filter((block) => block.trim()).join("\n\n"));
}

const isHeading = () => /^h\d$/i.test(document.queryCommandValue("formatBlock"));
const isList = () => document.queryCommandState("insertUnorderedList");

/** Replaces the textarea with the editor; the textarea stays, hidden, as what the form sends. */
function editor(textarea) {
  const { label: toolbarLabel, tools } = JSON.parse(textarea.dataset.rich);
  const box = document.createElement("div");
  const bar = document.createElement("div");
  const area = document.createElement("div");
  box.className = "ad-rich";
  bar.className = "ad-rich-tools";
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", toolbarLabel);
  area.className = "ad-rich-editor";
  area.id = `${textarea.name}-editor`;
  area.contentEditable = "true";
  area.setAttribute("role", "textbox");
  area.setAttribute("aria-multiline", "true");
  area.setAttribute("aria-label", $(`label[for="${textarea.id}"]`).textContent);
  if (textarea.getAttribute("aria-describedby")) area.setAttribute("aria-describedby", textarea.getAttribute("aria-describedby"));
  area.style.minHeight = `${textarea.rows * 21 + 18}px`;
  area.innerHTML = richTextHtml(textarea.value, { markTag: "b", heading: "h3" }); // escaped by richTextHtml
  bar.setAttribute("aria-controls", area.id);

  const emit = () => {
    const next = toText(area);
    if (next === textarea.value) return;
    textarea.value = next;
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const actions = {
    heading() {
      const was = isHeading();
      if (!was && isList()) document.execCommand("insertUnorderedList");
      document.execCommand("formatBlock", false, was ? "p" : "h3");
    },
    list() {
      if (isHeading()) document.execCommand("formatBlock", false, "p");
      document.execCommand("insertUnorderedList");
    },
    mark: () => document.execCommand("bold"),
  };
  const buttons = Object.entries(tools).map(([id, [label, hint, icon]]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ad-rich-tool";
    button.title = hint;
    button.append(markup(icon), label);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("mousedown", (event) => event.preventDefault()); // keep the selection in the editor
    button.addEventListener("click", () => {
      area.focus();
      document.execCommand("styleWithCSS", false, false);
      document.execCommand("defaultParagraphSeparator", false, "p");
      actions[id]();
      emit();
      update();
    });
    bar.append(button);
    return [id, button];
  });
  const update = () => {
    if (!area.contains(document.getSelection()?.anchorNode ?? null)) return;
    const active = { heading: isHeading(), list: isList(), mark: document.queryCommandState("bold") };
    for (const [id, button] of buttons) button.setAttribute("aria-pressed", active[id]);
  };

  document.addEventListener("selectionchange", update);
  area.addEventListener("focus", () => document.execCommand("defaultParagraphSeparator", false, "p"));
  area.addEventListener("input", emit);
  area.addEventListener("blur", emit);
  area.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && ["i", "u"].includes(event.key.toLowerCase())) event.preventDefault(); // no italic / underline
  });
  area.addEventListener("paste", (event) => {
    event.preventDefault();
    document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
  });
  area.addEventListener("drop", (event) => event.preventDefault());

  box.append(bar, area);
  textarea.before(box);
  textarea.hidden = true;
}
