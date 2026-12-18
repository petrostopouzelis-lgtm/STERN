import Link from "next/link";
import { deleteMockups } from "../actions";
import { fill } from "../_lib/dictionary";
import ConfirmDialog from "./ConfirmDialog";
import Icon from "./Icon";

/**
 * What still stands between the site and its launch, worked out from the real
 * state: mockups left, own content, the care services still showing the
 * design text, the default login, the site address.
 *   care: { open, total } care service posts still placeholders, and all; null
 *     while their pages are switched off (nothing to fill in then)
 */
export default function LaunchCheck({ t, mocks, defaultLogin, siteUrl, ownPosts, care }) {
  const tl = t.launch;
  const steps = [
    {
      id: "mocks",
      done: mocks.length === 0,
      title: tl.mocksTitle,
      text: mocks.length ? fill(tl.mocksOpen, { n: mocks.length }) : tl.mocksDone,
      action: mocks.length ? (
        <ConfirmDialog
          trigger={{ label: fill(tl.mocksAction, { n: mocks.length }), icon: "trash", className: "ad-button ad-button--danger-quiet ad-button--small" }}
          title={t.dialog.bulkTitle}
          text={fill(t.dialog.bulkText, { n: mocks.length })}
          items={mocks}
          confirmLabel={fill(t.dialog.confirmBulk, { n: mocks.length })}
          workingLabel={t.dialog.working}
          cancelLabel={t.dialog.cancel}
          action={deleteMockups}
          fields={{ back: "/admin" }}
        />
      ) : null,
    },
    {
      id: "content",
      done: ownPosts > 0,
      title: tl.contentTitle,
      text: ownPosts ? fill(tl.contentDone, { n: ownPosts }) : tl.contentOpen,
      action: ownPosts ? null : (
        <Link href="/admin/news/new" className="ad-button ad-button--secondary ad-button--small">
          <Icon name="plus" size={16} />
          {tl.contentAction}
        </Link>
      ),
    },
    care && {
      id: "care",
      done: care.open === 0,
      title: tl.careTitle,
      text: care.open ? fill(tl.careOpen, { n: care.open, total: care.total }) : fill(tl.careDone, care),
      action: care.open ? (
        <Link href="/admin/care" className="ad-button ad-button--secondary ad-button--small">
          <Icon name="edit" size={16} />
          {tl.careAction}
        </Link>
      ) : null,
    },
    { id: "login", done: !defaultLogin, title: tl.loginTitle, text: defaultLogin ? tl.loginOpen : tl.loginDone },
    { id: "domain", done: Boolean(siteUrl), title: tl.domainTitle, text: siteUrl ? fill(tl.domainDone, { url: siteUrl }) : tl.domainOpen },
  ].filter(Boolean);
  const done = steps.filter((step) => step.done).length;

  return (
    <section className="ad-panel ad-launch" aria-labelledby="launch-title">
      <div className="ad-panel-head">
        <h2 id="launch-title" className="ad-panel-title">
          {tl.title}
        </h2>
        <span className="ad-muted ad-num">{fill(tl.progress, { done, total: steps.length })}</span>
      </div>
      <div className="ad-progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={done} aria-labelledby="launch-title">
        <span style={{ width: `${(done / steps.length) * 100}%` }} />
      </div>
      {done === steps.length && <p className="ad-launch-ready">{tl.ready}</p>}
      <ol className="ad-steps">
        {steps.map((step) => (
          <li key={step.id} className={`ad-step ${step.done ? "is-done" : "is-open"}`}>
            <span className="ad-step-mark" aria-hidden="true">
              {step.done ? <Icon name="check" size={14} /> : null}
            </span>
            <div className="ad-step-text">
              <span className="ad-step-title">
                {step.title}
                <span className="ad-sr">{step.done ? " ✓" : ""}</span>
              </span>
              <span className="ad-step-sub">{step.text}</span>
              {step.action && <div className="ad-step-action">{step.action}</div>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
