import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata, homeUrlFor } from "@/lib/seo";
import { organizationLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { partnersOf } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { getHomeContent } from "@/content/home";
import Hero from "@/components/Hero/Hero";
import Button from "@/components/Button/Button";
import Divider from "@/components/Divider/Divider";
import Logo from "@/components/Logo/Logo";
import LocationsMap from "@/components/LocationsMap/LocationsMap";
import Panel from "@/components/Panel/Panel";
import ServiceTile from "@/components/ServiceTile/ServiceTile";
import CtaCard from "@/components/CtaCard/CtaCard";
import LanguagesBox from "@/components/LanguagesBox/LanguagesBox";
import styles from "./page.module.css";

/* Home page (Figma "STERN Landing Page - Standard PC"). Text: content/home.js */

/* icon = the slug of the service's post (content/care-posts.js) */
const SERVICE_TILES = [
  { key: "treatmentCare", icon: "treatment-care" },
  { key: "basicCare", icon: "basic-care" },
  { key: "homeCare", icon: "home-care" },
  { key: "domesticHelp", icon: "domestic-help" },
  { key: "preventativeCare", icon: "preventative-care" },
  { key: "homeAdaptation", icon: "home-adaptation" },
  { key: "additionalServices", icon: "additional-services" },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata({ route: "home", lang, description: getHomeContent(lang).hero.text, image: "/images/home/hero.png" });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const t = getHomeContent(lang);
  const brand = await getBrand();

  /* The other two companies: logos, and buttons and map areas that go to their
     sites' home pages. This company's own map area goes to Locations. */
  const locationsHref = href("locations", lang);
  const [left, right] = partnersOf(brand);
  const partnerHref = (partner) => homeUrlFor(partner, lang);

  return (
    <>
      <JsonLd data={organizationLd(lang)} />
      <Hero
        image="/images/home/hero.png"
        title={t.hero.title}
        text={t.hero.text}
        actions={
          <Button href={href("mission", lang)} variant="outline-light" className={styles.heroButton}>
            {t.hero.button}
          </Button>
        }
      />

      {/* Locations */}
      <section className={`container ${styles.locations}`} aria-labelledby="home-locations">
        <Divider className={styles.logoDivider}>
          <Logo brand={left} variant="monogram" width={45} alt="" />
          <Logo variant="monogram" width={54} />
          <Logo brand={right} variant="monogram" width={45} alt="" />
        </Divider>
        <h2 id="home-locations" className={`title-secondary ${styles.centered}`}>
          {t.locations.title}
        </h2>
        <div className={styles.locationsRow}>
          <div className={styles.locationsText}>
            <p className={`content-main ${styles.justified}`}>{t.locations.text}</p>
            <div className={styles.stack}>
              {[left, right].map((partner) => (
                <Button key={partner.id} href={partnerHref(partner)} size="secondary" fullWidth>
                  {t.locations.careIn[partner.id]}
                </Button>
              ))}
            </div>
          </div>
          <div className={styles.locationsMap}>
            <LocationsMap
              links={{
                [brand.id]: locationsHref,
                [left.id]: partnerHref(left),
                [right.id]: partnerHref(right),
              }}
            />
          </div>
        </div>
      </section>

      {/* Care journey */}
      <section className={styles.journey} aria-labelledby="home-journey">
        <h2 id="home-journey" className={`title-secondary ${styles.journeyBanner}`}>
          {t.journey.banner}
        </h2>
        <div className={styles.journeyBody}>
          <div className={styles.journeyImage}>
            <Image src="/images/home/care-journey.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 383px" />
          </div>
          <div className={styles.journeyText}>
            <p className={styles.journeyLead}>{t.journey.lead}</p>
            <p className="content-main">{t.journey.text}</p>
            <div className={styles.journeyButtons}>
              <Button href={href("careForMyself", lang)} size="secondary" fullWidth>
                {t.journey.myselfButton}
              </Button>
              <Button href={href("careForLovedOne", lang)} size="secondary" fullWidth>
                {t.journey.lovedOneButton}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className={`container ${styles.languages}`} aria-labelledby="home-languages">
        <div className={styles.languagesText}>
          <h2 id="home-languages" className="title-secondary">
            {t.languages.title}
          </h2>
          <p className={`content-main ${styles.justified}`}>{t.languages.text}</p>
        </div>
        <LanguagesBox className={styles.languagesBox} />
      </section>

      {/* Services */}
      <section className={`container ${styles.services}`} aria-labelledby="home-services">
        <Panel padding="xl" className={styles.servicesPanel}>
          <div className={styles.servicesHead}>
            <Logo variant="monogram" width={54} />
            <h2 id="home-services" className="title-secondary">
              {t.services.title}
            </h2>
          </div>
          <Divider />
          <p className={`content-main ${styles.justified}`}>{t.services.text}</p>
          <ul className={styles.tiles}>
            {SERVICE_TILES.map((tile) => (
              <li key={tile.key}>
                <ServiceTile
                  href={href("services", lang, tile.icon)}
                  icon={tile.icon}
                  label={t.services.tiles[tile.key]}
                  className={styles.tile}
                />
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      {/* Closing call-to-action cards */}
      <section className={`container ${styles.cta}`}>
        <CtaCard
          icon="consultation"
          text={t.cta.consultation.text}
          buttonLabel={t.cta.consultation.button}
          href={href("contact", lang)}
        />
        <CtaCard
          tone="pale"
          icon="news"
          text={t.cta.news.text}
          buttonLabel={t.cta.news.button}
          href={href("news", lang)}
        />
        <CtaCard
          tone="blue"
          icon="additional-services"
          text={t.cta.services.text}
          buttonLabel={t.cta.services.button}
          href={href("services", lang)}
        />
      </section>
    </>
  );
}
