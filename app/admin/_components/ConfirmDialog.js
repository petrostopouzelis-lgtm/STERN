"use client";

import { useRef } from "react";
import { useFormStatus } from "react-dom";
import Icon from "./Icon";

function ConfirmButton({ label, working }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="ad-button ad-button--danger" disabled={pending} autoFocus>
      {pending ? working : label}
    </button>
  );
}

/**
 * A button that opens a modal asking to confirm a destructive action.
 *   trigger: { label, icon, className, iconOnly }
 *   fields: hidden form fields for the Server Action
 *   items: optional list of what will go (shown in the dialog)
 */
export default function ConfirmDialog({ trigger, title, text, items, confirmLabel, workingLabel, cancelLabel, action, fields }) {
  const dialog = useRef(null);
  return (
    <>
      <button
        type="button"
        className={trigger.className}
        title={trigger.iconOnly ? trigger.label : undefined}
        onClick={() => dialog.current?.showModal()}
      >
        {trigger.icon && <Icon name={trigger.icon} size={16} />}
        {trigger.iconOnly ? <span className="ad-sr">{trigger.label}</span> : trigger.label}
      </button>
      <dialog
        ref={dialog}
        className="ad-dialog"
        aria-labelledby={`${fields.slug ?? "bulk"}-dialog-title`}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <form action={action} className="ad-dialog-body">
          {Object.entries(fields).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}
          <div className="ad-dialog-icon" aria-hidden="true">
            <Icon name="trash" size={20} />
          </div>
          <h2 id={`${fields.slug ?? "bulk"}-dialog-title`} className="ad-dialog-title">
            {title}
          </h2>
          <p className="ad-dialog-text">{text}</p>
          {items?.length > 0 && (
            <ul className="ad-dialog-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <div className="ad-dialog-actions">
            <button type="button" className="ad-button ad-button--secondary" onClick={() => dialog.current?.close()}>
              {cancelLabel}
            </button>
            <ConfirmButton label={confirmLabel} working={workingLabel} />
          </div>
        </form>
      </dialog>
    </>
  );
}
