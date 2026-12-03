"use client";

import { useActionState, useState } from "react";
import { login } from "../actions";
import Icon from "./Icon";

export default function LoginForm({ t }) {
  const [state, action, pending] = useActionState(login, null);
  const [show, setShow] = useState(false);
  const tl = t.login;
  return (
    <form action={action} className="ad-login-form">
      {state?.error && (
        <div className="ad-notice ad-notice--danger" role="alert">
          <Icon name="alert" size={18} />
          <p>{tl.error}</p>
        </div>
      )}
      <div className="ad-field">
        <div className="ad-field-label">
          <label htmlFor="username">{tl.username}</label>
        </div>
        <input id="username" name="username" autoComplete="username" defaultValue={state?.username ?? ""} required autoFocus />
      </div>
      <div className="ad-field">
        <div className="ad-field-label">
          <label htmlFor="password">{tl.password}</label>
        </div>
        <div className="ad-affix">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required />
          <button type="button" className="ad-iconbutton ad-affix-button" onClick={() => setShow((value) => !value)} aria-pressed={show} title={show ? tl.hide : tl.show}>
            <Icon name={show ? "eyeOff" : "eye"} size={18} />
            <span className="ad-sr">{show ? tl.hide : tl.show}</span>
          </button>
        </div>
      </div>
      <button type="submit" className="ad-button ad-button--block" disabled={pending}>
        {pending ? tl.working : tl.submit}
      </button>
    </form>
  );
}
