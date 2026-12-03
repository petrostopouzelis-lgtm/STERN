"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="admin-form">
      <fieldset className="admin-fieldset">
        <legend>Anmelden / Log in</legend>
        {state?.error && (
          <p className="admin-error" role="alert">
            {state.error}
          </p>
        )}
        <div className="admin-field">
          <label htmlFor="username">Benutzername / Username</label>
          <input id="username" name="username" autoComplete="username" required />
        </div>
        <div className="admin-field">
          <label htmlFor="password">Passwort / Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <div>
          <button type="submit" className="admin-button" disabled={pending}>
            {pending ? "…" : "Anmelden / Log in"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
