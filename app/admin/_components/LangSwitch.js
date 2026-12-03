import { setAdminLang } from "../actions";

/* DE | EN for the admin's own texts (a cookie). Content is always in both languages. */
export default function LangSwitch({ lang, label }) {
  return (
    <form action={setAdminLang} className="ad-segmented" aria-label={label}>
      {[
        ["de", "Deutsch", "DE"],
        ["en", "English", "EN"],
      ].map(([value, name, short]) => (
        <button key={value} type="submit" name="lang" value={value} aria-pressed={lang === value} lang={value} title={name}>
          <span aria-hidden="true">{short}</span>
          <span className="ad-sr">{name}</span>
        </button>
      ))}
    </form>
  );
}
