import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { partnersOf } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Logo from "@/components/Logo/Logo";
import { getLocationsContent } from "@/content/locations";
import Button from "@/components/Button/Button";
import LocationsMap from "@/components/LocationsMap/LocationsMap";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import styles from "./page.module.css";

/* Locations page (Figma "STERN Locations Page - Standard PC"). Text: content/locations.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getLocationsContent(lang);
  return pageMetadata({ route: "locations", lang, title: t.metaTitle, description: t.intro.text });
}

export default async function LocationsPage({ params }) {
  const { lang } = await params;
  const t = getLocationsContent(lang);
  const brand = await getBrand();
  /* A card for each of the other two companies, linking to their site. Their web
     addresses aren't known yet (config/brands.js): until then the buttons and
     map areas go to the Contact page (see README) */
  const partners = partnersOf(brand);
  const partnerHref = (partner) => (partner.siteUrl ? partner.siteUrl + href("home", lang) : href("contact", lang));

  return (
    <>
      {/* Intro: text beside the map (stacked below 1200px) */}
      <section className={styles.intro} aria-labelledby="locations-title">
        <div className={styles.introText}>
          <div>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
            <h1 id="locations-title" className="title-secondary">
              {t.intro.title}
            </h1>
          </div>
          <p className={styles.introBody}>{t.intro.text}</p>
        </div>
        <div className={styles.introMap}>
          <LocationsMap
            className={styles.map}
            links={{
              [brand.id]: href("contact", lang),
              ...Object.fromEntries(partners.map((p) => [p.id, partnerHref(p)])),
            }}
          />
        </div>
      </section>

      {/* Partner cards */}
      <section className={styles.partnersBand} aria-label={t.intro.eyebrow}>
        <ul className={`container ${styles.partners}`}>
          {partners.map((partner) => {
            const id = partner.id;
            return (
            <li key={id} className={`${styles.card} ${styles[id]}`}>
              {/* the partner's own coloured logo, as in the Figma cards */}
              <Logo brand={partner} variant="monogram" width={54} alt="" className={styles.cardLogo} />
              <h2 id={`partner-${id}`} className={styles.cardTitle}>
                {t.partners[id].title}
              </h2>
              <p className={styles.cardText}>{t.partners[id].text}</p>
              <Button href={partnerHref(partner)} fullWidth aria-describedby={`partner-${id}`} className={styles.cardButton}>
                {t.partners[id].button}
              </Button>
            </li>
            );
          })}
        </ul>
      </section>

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
