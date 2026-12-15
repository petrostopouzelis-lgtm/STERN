/**
 * Comfort for the PHP admin: language tabs, the text editor, the image preview,
 * the address made from the title, and questions before something is lost. The
 * forms also work without it; PHP checks everything again.
 *
 * rich-text.js and slug.js are copies of lib/ (scripts/build-static.mjs).
 */
import { normalizeRichText, richTextHtml } from "./rich-text.js";
import { slugify } from "./slug.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* ---------- menu on phones ---------- */

$("[data-menu]")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", open);
  document.documentElement.toggleAttribute("data-nav-open", open);
});

/* ---------- questions before deleting ---------- */

for (const form of $$("form[data-confirm]"))
  form.addEventListener("submit", (event) => {
    if (!window.confirm(form.dataset.confirm)) event.preventDefault();
  });

/* ---------- the form for a post, job or service ---------- */

const form = $("[data-entry]");
if (form) {
  languageTabs();
  $$("textarea[data-rich]", form).forEach(editor);
  imageField();
  addressFromTitle();
  unsavedWarning();
}

/** The German and English text in one place, with a tab each. */
function languageTabs() {
  const sections = $$("[data-lang]", form);
  const list = document.createElement("div");
  list.className = "ad-langtabs";
  list.setAttribute("role", "tablist");

  const tabs = sections.map((section) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = `tab-${section.dataset.lang}`;
    tab.className = `ad-langtab ${$("[aria-invalid]", section) ? "is-invalid" : ""}`;
    tab.setAttribute("role", "tab");
    tab.textContent = section.dataset.langName;
    section.id = `panel-${section.dataset.lang}`;
    section.setAttribute("role", "tabpanel");
    section.setAttribute("aria-labelledby", tab.id);
    tab.setAttribute("aria-controls", section.id);
    tab.addEventListener("click", () => show(section));
    list.append(tab);
    return tab;
  });
  const show = (shown) =>
    sections.forEach((section, i) => {
      section.hidden = section !== shown;
      tabs[i].setAttribute("aria-selected", section === shown);
    });

  sections[0].before(list);
  show(sections.find((section) => $("[aria-invalid]", section)) || sections[0]);
}

/** The address follows the title until it is changed by hand. */
function addressFromTitle() {
  const address = $("[data-slug]", form);
  if (!address) return;
  const [de, en] = ["de", "en"].map((lang) => $(`[name="${lang}_title"]`, form));
  let own = address.value !== "";
  address.addEventListener("input", () => (own = address.value !== ""));
  address.addEventListener("change", () => (address.value = slugify(address.value)));
  for (const title of [de, en]) title.addEventListener("input", () => own || (address.value = slugify(en.value || de.value)));
}

function unsavedWarning() {
  let changed = false;
  form.addEventListener("input", () => (changed = true));
  form.addEventListener("submit", () => (changed = false));
  window.addEventListener("beforeunload", (event) => {
    if (changed) event.preventDefault();
  });
}

/* ---------- image ---------- */

const MAX_SIDE = 2000; // as IMAGE_SIDE in api/lib/upload.php

/** Shows the chosen picture and makes large photos smaller before they are sent (hosts limit the size of a form). */
function imageField() {
  const input = $('input[type="file"]', form);
  const photo = $("[data-preview]", form);
  const zone = $("[data-drop]", form);
  const online = photo.getAttribute("src");
  const submit = $('.ad-savebar button[type="submit"]', form);

  const put = (file) => {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
  };
  const show = (file) => {
    if (photo.src.startsWith("blob:")) URL.revokeObjectURL(photo.src);
    if (file) photo.src = URL.createObjectURL(file);
    else if (online) photo.src = online;
    photo.hidden = !file && !online;
  };

  input.addEventListener("change", async () => {
    const [file] = input.files;
    show(file);
    if (!file) return;
    submit.disabled = true;
    const smaller = await shrink(file).catch(() => null); // not a picture the browser knows: PHP decides
    if (smaller && input.files[0] === file) put(smaller);
    submit.disabled = false;
  });

  for (const type of ["dragover", "dragleave", "drop"])
    zone.addEventListener(type, (event) => {
      event.preventDefault();
      zone.classList.toggle("is-over", type === "dragover");
    });
  zone.addEventListener("drop", (event) => {
    const [file] = event.dataTransfer.files;
    if (!file) return;
    put(file);
    input.dispatchEvent(new Event("change", { bubbles: true }));
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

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

/** Replaces the textarea with an editor; the textarea stays, hidden, as what the form sends. */
function editor(textarea) {
  const labels = JSON.parse(textarea.dataset.rich);
  const box = document.createElement("div");
  const bar = document.createElement("div");
  const area = document.createElement("div");
  box.className = "ad-rich";
  bar.className = "ad-rich-tools";
  bar.setAttribute("role", "toolbar");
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
  const buttons = Object.entries(labels).map(([id, [label, hint]]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ad-rich-tool";
    button.title = hint;
    button.textContent = label;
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
