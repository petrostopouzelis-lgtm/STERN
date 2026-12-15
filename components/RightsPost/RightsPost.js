import Image from "next/image";
import { href } from "@/lib/routes";
import { getRightsPost } from "@/content/rights";
import { formatDate } from "@/content/news";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import { isStaticExport } from "@/lib/static-export";
import { articleLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import Accordion from "@/components/Accordion/Accordion";
import SmoothDetails from "@/components/SmoothDetails/SmoothDetails";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import Icon from "@/components/Icon/Icon";
import LiveSidebar from "@/components/LiveSidebar/LiveSidebar";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import styles from "./RightsPost.module.css";

/**
 * Care rights post (Figma "Discover your care rights as a care receiver / care
 * taker post"). Both posts share this layout; the text is in content/rights.js.
 *
 *   route: "careReceiverRights" | "careTakerRights"
 *
 * Tablet and mobile add the "Navigate To" box (links to each topic) under the
 * header; desktop has none, as in Figma.
 */
export default async function RightsPost({ route, lang }) {
  const t = getRightsPost(route, lang);
  const s = getSidebarContent(lang);
  const groups = await getSidebarGroups(lang);
  const titleId = `${route}-title`;
  const navItems = [{ id: "introduction", nav: t.introduction }, ...t.topics];

  return (
    <>
      <JsonLd
        data={articleLd({ url: href(route, lang), title: t.title, description: t.lead, image: t.image, date: t.date, author: t.author, lang })}
      />
      <article className={styles.article} aria-labelledby={titleId}>
        <header className={`container ${styles.head}`}>
          <div className={styles.photo}>
            <Image src={t.image} alt="" fill priority sizes="(max-width: 767px) 100vw, 350px" className={styles.image} />
          </div>
          <div className={styles.headText}>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.eyebrow}</p>
            <h1 id={titleId} className="title-secondary">
              {t.title}
            </h1>
            <p className={styles.lead}>{t.lead}</p>
            <p className={styles.meta}>
              <span>
                {t.by} {t.author}
              </span>
              <Icon name="dot" />
              <time dateTime={t.date}>{formatDate(t.date, lang)}</time>
            </p>
          </div>
        </header>

        {/* Figma "Component 1": closed by default, a grid of topic links when open */}
        <nav className={`container ${styles.toc}`} aria-label={t.navigate}>
          <SmoothDetails className={styles.tocDetails}>
            <summary className={styles.tocSummary}>
              <span>{t.navigate}</span>
              <span className={styles.tocArrow} aria-hidden="true" />
            </summary>
            <ul className={styles.tocList}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.tocLink}>
                    {item.nav}
                  </a>
                </li>
              ))}
            </ul>
          </SmoothDetails>
        </nav>

        <div className={`container ${styles.main}`}>
          <div className={styles.content}>
            <p id="introduction" className={`${styles.text} ${styles.anchor}`}>
              {t.intro}
            </p>

            {t.topics.map((topic) => (
              <section key={topic.id} id={topic.id} className={`${styles.topic} ${styles.anchor}`} aria-labelledby={`${topic.id}-title`}>
                <h2 id={`${topic.id}-title`} className={`header-secondary ${styles.topicTitle}`}>
                  {topic.title}
                </h2>
                <p className={styles.text}>{topic.text}</p>
                {topic.notes.length > 0 && (
                  <ul className={styles.notes}>
                    {topic.notes.map((note) => (
                      <li key={note.slice(0, 40)}>{note}</li>
                    ))}
                  </ul>
                )}
                {topic.more && (
                  <Accordion title={t.readMore} size="small">
                    {topic.more.split("\n\n").map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </Accordion>
                )}
              </section>
            ))}

            {t.outro && <p className={styles.text}>{t.outro}</p>}
          </div>

          {isStaticExport ? (
            <LiveSidebar s={s} initial={groups} lang={lang} className={styles.sidebar} />
          ) : (
            <PostSidebar title={s.title} groups={groups} className={styles.sidebar} />
          )}
        </div>
      </article>

      <ConsultationBanner
        tone="light"
        className={styles.banner}
        image="/images/shared/consultation-banner.png"
        title={t.banner.title}
        text={t.banner.text}
        buttonLabel={t.banner.button}
        href={href("contact", lang)}
      />
    </>
  );
}
