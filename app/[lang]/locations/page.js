import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getLocationsContent } from "@/content/locations";
import Button from "@/components/Button/Button";
import LocationsMap from "@/components/LocationsMap/LocationsMap";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import styles from "./page.module.css";

/* Locations page (Figma "STERN Locations Page - Standard PC"). Text: content/locations.js */

/* Coloured town logos as in the Figma cards (same files as the map) */
const PARTNERS = [
  { id: "offenbach", logo: { src: "/brand/offenbach-monogram-primary.png", width: 83, height: 48 } },
  { id: "rodgau", logo: { src: "/brand/rodgau-monogram-primary.png", width: 56, height: 48 } },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getLocationsContent(lang);
  return pageMetadata({ route: "locations", lang, title: t.metaTitle, description: t.intro.text });
}

export default async function LocationsPage({ params }) {
  const { lang } = await params;
  const t = getLocationsContent(lang);
  const brand = brands[defaultBrandId];
  /* Partner web addresses aren't known yet (config/brands.js): until then the
     buttons and map areas go to the Contact page (see README) */
  const partnerHref = (id) => brand.partnerSites[id] || href("contact", lang);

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
              frankfurt: href("contact", lang),
              offenbach: partnerHref("offenbach"),
              rodgau: partnerHref("rodgau"),
            }}
          />
        </div>
      </section>

      {/* Partner cards */}
      <section className={styles.partnersBand} aria-label={t.intro.eyebrow}>
        <ul className={`container ${styles.partners}`}>
          {PARTNERS.map(({ id, logo }) => (
            <li key={id} className={`${styles.card} ${styles[id]}`}>
              <Image src={logo.src} alt="" width={logo.width} height={logo.height} className={styles.cardLogo} />
              <h2 id={`partner-${id}`} className={styles.cardTitle}>
                {t.partners[id].title}
              </h2>
              <p className={styles.cardText}>{t.partners[id].text}</p>
              <Button href={partnerHref(id)} fullWidth aria-describedby={`partner-${id}`} className={styles.cardButton}>
                {t.partners[id].button}
              </Button>
            </li>
          ))}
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
