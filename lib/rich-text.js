/**
 * Post text with a little formatting, written in the /admin editor and shown
 * on the site (news posts, care service posts, job posts).
 *
 * Stored as plain text so data/*.json stays readable and old posts keep working:
 *   blocks are separated by a blank line
 *   "## Title"           a heading
 *   "- one\n- two"       a bullet list (every line starts with "- ")
 *   anything else        a paragraph (one line)
 *   "==words=="          highlighted words (brand green), inside any block
 *
 * Shared by the site (RichText component), the admin editor (client) and the
 * Server Actions, so it has no server or browser imports.
 */

const MARK = /==(.+?)==/g;

/** "a ==b== c" -> [{ text: "a " }, { text: "b", mark: true }, { text: " c" }] */
export function parseInline(text) {
  const spans = [];
  let last = 0;
  for (const match of text.matchAll(MARK)) {
    if (match.index > last) spans.push({ text: text.slice(last, match.index) });
    spans.push({ text: match[1], mark: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) spans.push({ text: text.slice(last) });
  return spans;
}

const clean = (text) => text.replace(/\s+/g, " ").trim();

/** Text -> [{ type: "p" | "h", text } | { type: "ul", items: [text] }] */
export function parseRichText(value) {
  if (!value) return [];
  return String(value)
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith("## ")) return { type: "h", text: clean(block.slice(3)) };
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.every((line) => /^[-•]\s/.test(line))) return { type: "ul", items: lines.map((line) => clean(line.slice(2))).filter(Boolean) };
      return { type: "p", text: clean(block) };
    })
    .filter((block) => (block.type === "ul" ? block.items.length : block.text));
}

/** Blocks -> stored text */
export function serializeRichText(blocks) {
  return blocks
    .map((block) => (block.type === "h" ? `## ${block.text}` : block.type === "ul" ? block.items.map((item) => `- ${item}`).join("\n") : block.text))
    .join("\n\n");
}

/** Tidies text from a form: whitespace, empty highlights, stray markers. */
export function normalizeRichText(value) {
  const tidy = (text) =>
    text
      .replace(/====/g, "")
      .replace(/==\s*([^=]*?)\s*==/g, (match, inner) => (inner ? `==${inner}==` : ""))
      .trim();
  return serializeRichText(
    parseRichText(value)
      .map((block) => (block.type === "ul" ? { ...block, items: block.items.map(tidy).filter(Boolean) } : { ...block, text: tidy(block.text) }))
      .filter((block) => (block.type === "ul" ? block.items.length : block.text))
  );
}

/** Without the markers (for summaries, search and structured data). */
export const plainInline = (text) => text.replace(MARK, "$1");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inlineHtml = (text, markTag) => parseInline(text).map((span) => (span.mark ? `<${markTag}>${escape(span.text)}</${markTag}>` : escape(span.text))).join("");

/**
 * Escaped HTML of the text. markTag "strong" for structured data (JobPosting),
 * "b" for the admin editor (where the bold command toggles the highlight).
 */
export function richTextHtml(value, { markTag = "strong", heading = "h2" } = {}) {
  return parseRichText(value)
    .map((block) =>
      block.type === "h"
        ? `<${heading}>${inlineHtml(block.text, markTag)}</${heading}>`
        : block.type === "ul"
          ? `<ul>${block.items.map((item) => `<li>${inlineHtml(item, markTag)}</li>`).join("")}</ul>`
          : `<p>${inlineHtml(block.text, markTag)}</p>`
    )
    .join("");
}

/**
 * Job text in the earlier shape { intro: [blocks], sections: [{ title, items }] }
 * (the seed jobs, and jobs saved before the editor) as rich text; text that is
 * already a string comes back as it is.
 */
export function jobBodyText(body) {
  if (!body || typeof body === "string") return body || "";
  const sections = (body.sections || []).map((section) => [`## ${section.title}`, section.items.map((item) => `- ${item}`).join("\n")].filter((part) => part.trim() && part !== "## ").join("\n\n"));
  return [...(body.intro || []), ...sections].filter(Boolean).join("\n\n");
}
