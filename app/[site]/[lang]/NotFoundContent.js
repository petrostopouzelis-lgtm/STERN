"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useBrand } from "@/components/BrandProvider/BrandProvider";
import { href } from "@/lib/routes";
import Divider from "@/components/Divider/Divider";
import Icon from "@/components/Icon/Icon";
import Logo from "@/components/Logo/Logo";
import ServiceTile from "@/components/ServiceTile/ServiceTile";
import styles from "./not-found.module.css";

/* not-found.js gets no params, so the language comes from the address
   (known at build time: the layout's generateStaticParams). */
const TEXT = {
  de: {
    metaTitle: "Seite nicht gefunden",
    title: "Diese Seite gibt es leider nicht",
    text: "Vielleicht hat sich die Adresse geändert oder der Beitrag ist nicht mehr online. Von hier aus finden Sie schnell weiter:",
    links: "Weiter zu",
    urgent: "Sie brauchen dringend Hilfe?",
    emergency: "Notfallkontakt",
    tiles: { home: "Startseite", services: "Unsere Leistungen", news: "Aktuelles", contact: "Kontakt" },
  },
  en: {
    metaTitle: "Page not found",
    title: "Sorry, this page doesn’t exist",
    text: "The address may have changed, or the post is no longer online. These links will get you back on track:",
    links: "Go to",
    urgent: "Need help urgently?",
    emergency: "Emergency Contact",
    tiles: { home: "Home", services: "Our Services", news: "News", contact: "Contact Us" },
  },
};

/* Four ways back, as the home page's service tiles */
const TILES = [
  { key: "home", icon: "home" },
  { key: "services", icon: "basic-care" },
  { key: "news", icon: "news" },
  { key: "contact", icon: "consultation" },
];

export default function NotFoundContent() {
  const { lang } = useParams();
  const t = TEXT[lang] || TEXT.de;
  const brand = useBrand();
  const emergency = brand.contact.emergency;
  const metaTitle = `${t.metaTitle} | ${brand.shortName}`;

  // The browser draws this page (the layout's [lang] segment makes Next send an
  // empty shell for 404s), which brings back the layout's default title.
  useEffect(() => {
    document.title = metaTitle;
  }, [metaTitle]);

  return (
    <section className={`container ${styles.page}`} aria-labelledby="not-found-title">
      <Divider className={styles.divider}>
        <Logo variant="monogram" width={54} alt="" />
      </Divider>

      <div className={styles.head}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h1 id="not-found-title" className={`title-main ${styles.title}`}>
          <span className="visually-hidden">404: </span>
          {t.title}
        </h1>
        <p className={`content-main ${styles.text}`}>{t.text}</p>
      </div>

      <nav aria-label={t.links}>
        <ul className={styles.tiles}>
          {TILES.map((tile) => (
            <li key={tile.key}>
              <ServiceTile href={href(tile.key, lang)} icon={tile.icon} label={t.tiles[tile.key]} className={styles.tile} />
            </li>
          ))}
        </ul>
      </nav>

      <p className={styles.urgent}>
        <span>{t.urgent}</span>
        <a href={emergency.href} className={styles.phone}>
          <span>{t.emergency}:</span>
          <span className={styles.number}>
            <Icon name="phone" size={24} color="current" />
            {emergency.label}
          </span>
        </a>
      </p>
    </section>
  );
}
