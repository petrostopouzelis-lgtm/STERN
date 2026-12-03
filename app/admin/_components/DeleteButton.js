"use client";

import { useFormStatus } from "react-dom";

function Submit({ label }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="admin-button admin-button--danger" disabled={pending}>
      {pending ? "…" : label}
    </button>
  );
}

/** Delete form for one item; asks before it sends. action: deleteNews / deleteJob */
export default function DeleteButton({ action, slug, title }) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(`„${title}“ wirklich löschen? / Really delete “${title}”?\n\nDas kann nicht rückgängig gemacht werden. / This can't be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <Submit label="Löschen / Delete" />
    </form>
  );
}
