"use client";

import { useEffect, useRef, useState } from "react";
import { normalizeRichText, richTextHtml } from "@/lib/rich-text";
import Icon from "./Icon";

/* ---------- editor DOM -> stored text (lib/rich-text.js) ---------- */

const BLOCKS = new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE"]);
const MARKS = new Set(["B", "STRONG", "MARK"]);

/* one line of text; bold / mark = highlighted (==…==), spaces kept outside the markers */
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
          [...node.querySelectorAll("li")]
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

/* ---------- the field ---------- */

const TOOLS = [
  { id: "heading", icon: "heading" },
  { id: "list", icon: "list" },
  { id: "mark", icon: "highlight" },
];

/**
 * Text field with three formats, for the post text: select text (or put the
 * cursor in a line) and press Heading, Bullets or Highlight; press again to
 * undo it. Shortcuts: Ctrl/Cmd+B highlights. Pasted text arrives without its
 * formatting. What is shown is what the site shows (same green, same bullet).
 * The stored text (lib/rich-text.js) goes with the form in a hidden input.
 *   value / onChange: the stored text, as with a textarea
 */
export default function RichTextField({ name, label, hint, optional, t, value, onChange, rows = 12 }) {
  const editorRef = useRef(null);
  const lastValue = useRef(value);
  const [active, setActive] = useState({});
  const tf = t.form;

  // the stored text into the editor once (later the editor is the source)
  useEffect(() => {
    editorRef.current.innerHTML = richTextHtml(value, { markTag: "b", heading: "h3" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, []);

  // which formats apply where the cursor is (pressed buttons)
  useEffect(() => {
    const update = () => {
      const selection = document.getSelection();
      if (!selection?.anchorNode || !editorRef.current?.contains(selection.anchorNode)) return;
      setActive({
        heading: /^h\d$/i.test(document.queryCommandValue("formatBlock")),
        list: document.queryCommandState("insertUnorderedList"),
        mark: document.queryCommandState("bold"),
      });
    };
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);

  const emit = () => {
    const next = toText(editorRef.current);
    if (next === lastValue.current) return;
    lastValue.current = next;
    onChange({ target: { value: next } });
  };

  const apply = (id) => {
    const editor = editorRef.current;
    editor.focus();
    document.execCommand("styleWithCSS", false, false);
    document.execCommand("defaultParagraphSeparator", false, "p");
    if (id === "heading") {
      const isHeading = /^h\d$/i.test(document.queryCommandValue("formatBlock"));
      if (!isHeading && document.queryCommandState("insertUnorderedList")) document.execCommand("insertUnorderedList");
      document.execCommand("formatBlock", false, isHeading ? "p" : "h3");
    } else if (id === "list") {
      if (/^h\d$/i.test(document.queryCommandValue("formatBlock"))) document.execCommand("formatBlock", false, "p");
      document.execCommand("insertUnorderedList");
    } else {
      document.execCommand("bold");
    }
    emit();
    setActive((old) => ({ ...old, [id]: !old[id] }));
  };

  return (
    <div className="ad-field">
      <div className="ad-field-label">
        <span id={`${name}-label`}>{label}</span>
        {optional && <span className="ad-optional">{tf.optional}</span>}
      </div>
      {hint && (
        <p id={`${name}-hint`} className="ad-hint">
          {hint}
        </p>
      )}
      <div className="ad-rich">
        <div className="ad-rich-tools" role="toolbar" aria-label={tf.formatting} aria-controls={`${name}-editor`}>
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              className="ad-rich-tool"
              aria-pressed={Boolean(active[tool.id])}
              title={tf[`format_${tool.id}_hint`]}
              // keep the selection in the editor
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => apply(tool.id)}
            >
              <Icon name={tool.icon} size={16} />
              {tf[`format_${tool.id}`]}
            </button>
          ))}
        </div>
        <div
          ref={editorRef}
          id={`${name}-editor`}
          className="ad-rich-editor"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-labelledby={`${name}-label`}
          aria-describedby={hint ? `${name}-hint` : undefined}
          style={{ minHeight: `${rows * 21 + 18}px` }}
          onFocus={() => document.execCommand("defaultParagraphSeparator", false, "p")}
          onInput={emit}
          onBlur={emit}
          onKeyDown={(event) => {
            if ((event.ctrlKey || event.metaKey) && ["i", "u"].includes(event.key.toLowerCase())) event.preventDefault(); // no italic / underline
          }}
          onPaste={(event) => {
            event.preventDefault();
            document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
          }}
          onDrop={(event) => event.preventDefault()}
        />
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
