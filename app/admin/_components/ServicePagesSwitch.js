import { setServicePages } from "../actions";

/** Switch for the care services' own pages (/admin/care). Works at once, like hiding a post. */
export default function ServicePagesSwitch({ on, t }) {
  const ts = t.care.pages;
  return (
    <form action={setServicePages} className="ad-panel ad-switchrow">
      <div>
        <h2 id="service-pages" className="ad-panel-title">
          {ts.title}
        </h2>
        <p id="service-pages-text" className="ad-hint">
          {on ? ts.on : ts.off}
        </p>
      </div>
      <input type="hidden" name="on" value={on ? "0" : "1"} />
      <button type="submit" role="switch" aria-checked={on} aria-labelledby="service-pages" aria-describedby="service-pages-text" className="ad-switch">
        <span className="ad-switch-track" aria-hidden="true" />
        <span aria-hidden="true">{on ? ts.stateOn : ts.stateOff}</span>
      </button>
    </form>
  );
}
