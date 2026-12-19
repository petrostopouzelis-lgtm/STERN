import { href } from "@/lib/routes";
import { partnersOf } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { getNewsContent } from "@/content/news";
import NewsList from "../news/NewsList";
import Logo from "@/components/Logo/Logo";
import Icon, { ICON_SIZES } from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import Divider from "@/components/Divider/Divider";
import ServiceTile from "@/components/ServiceTile/ServiceTile";
import CtaCard from "@/components/CtaCard/CtaCard";
import PostCard from "@/components/PostCard/PostCard";
import Accordion from "@/components/Accordion/Accordion";
import ContactInfo from "@/components/ContactInfo/ContactInfo";
import FormField, { FileUpload } from "@/components/FormField/FormField";
import Panel from "@/components/Panel/Panel";
import BulletList from "@/components/BulletList/BulletList";
import styles from "./page.module.css";

/*
 * Internal review page: every token and component next to its Figma name.
 * Sample text is copied from the English Figma pages.
 */

export const metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

/* the brand's colours (this domain's company), then the shared ones */
const brandColors = (b) => [
  { token: "--color-primary", figma: `color/primary ${b.id}/full`, hex: b.colors.primary.toUpperCase() },
  { token: "--color-primary-light", figma: `color/primary ${b.id}/light`, hex: b.colors.primaryLight.toUpperCase() },
  ...(b.colors.primaryText ? [{ token: "--color-primary-text", figma: `color/primary ${b.id}/text`, hex: b.colors.primaryText.toUpperCase() }] : []),
  {
    token: "--gradient-brand",
    figma: `color/primary ${b.id}/gradient`,
    hex: `${b.colors.gradientStart.toUpperCase()} → ${b.colors.gradientEnd.toUpperCase()}`,
    gradient: true,
  },
];

const sharedColors = [
  { token: "--color-background", figma: "color/elementary/background 1", hex: "#F6F6EE" },
  { token: "--color-light-gray", figma: "color/elementary/light gray", hex: "#EAEAEA" },
  { token: "--color-white", figma: "color/elementary/white", hex: "#FFFFFF" },
  { token: "--color-black", figma: "color/elementary/black", hex: "#000000" },
  { token: "--color-accent-pale", figma: "color/accent/pale", hex: "#EB9D9D" },
  { token: "--color-accent-blue", figma: "color/accent/blue", hex: "#102542" },
  { token: "--color-accent-red", figma: "color/accent/red", hex: "#F02D3A" },
];

const typeStyles = [
  { className: "title-main", name: "Main Title", spec: "DM Serif Text 48 / 36 mobile" },
  { className: "title-secondary", name: "Secondary Title", spec: "DM Serif Text 36 / 28 mobile" },
  { className: "header-main", name: "Main Header", spec: "DM Sans Medium 28 / SemiBold 24 mobile" },
  { className: "header-secondary", name: "Secondary Header", spec: "DM Sans Medium 24 / 20 mobile" },
  { className: "content-main", name: "Main content", spec: "DM Sans Regular 20 / 18 mobile, line height 1.4" },
  { className: "content-secondary", name: "Secondary content", spec: "DM Sans Regular 18 / 16 mobile, line height 1.4" },
];

const spacing = [
  ["--space-xs", "8px", "spacing/xs"],
  ["--space-s", "16px", "spacing/s"],
  ["--space-m", "24px", "spacing/m"],
  ["--space-l", "40px", "spacing/l"],
  ["--space-xl", "56px", "spacing/xl"],
  ["--space-2xl", "64px", "section padding"],
];

const shadows = [
  ["--shadow-standard", "primary standard"],
  ["--shadow-downwards", "primary downwards"],
  ["--shadow-button-3d", "button 3d effect"],
];

const services = [
  ["treatment-care", "Treatment Care"],
  ["basic-care", "Basic Care"],
  ["home-care", "Home Care"],
  ["domestic-help", "Domestic Help"],
  ["preventative-care", "Preventative Care"],
  ["home-adaptation", "Home adaptation"],
  ["additional-services", "Additional Services"],
];

const GRADIENT_ICONS = new Set(["caret-gradient", "caret-gradient-open", "accordion-closed", "accordion-open", "bullet"]);

function Section({ title, figma, children }) {
  return (
    <section className={styles.section}>
      <header className={styles.sectionHeader}>
        <h2 className="title-secondary">{title}</h2>
        {figma && <p className={styles.figma}>Figma: {figma}</p>}
      </header>
      {children}
    </section>
  );
}

export default async function DesignSystemPage({ params }) {
  const { lang } = await params;
  const brand = await getBrand();
  const [left, right] = partnersOf(brand);
  const colors = [...brandColors(brand), ...sharedColors];
  const c = brand.contact;

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <p className="eyebrow">STERN website</p>
        <h1 className="title-main">Design system</h1>
        <p className="content-main">
          Tokens and components from the Figma &quot;design system&quot; page, built in plain CSS. Brand: {brand.id}.
          The top bar, header and footer on this page are the live components; open the accessibility menu in the
          top bar to try the toggles and the text-size slider.
        </p>
      </header>

      <Section title="Colours" figma="color/*">
        <ul className={styles.swatches}>
          {colors.map((color) => (
            <li key={color.token} className={styles.swatch}>
              <span
                className={styles.chip}
                style={{ background: `var(${color.token})` }}
              />
              <code>{color.token}</code>
              <span className={styles.meta}>{color.figma}</span>
              <span className={styles.meta}>{color.hex}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography" figma="pc typography / mobile typography">
        <div className={styles.stack}>
          {typeStyles.map((t) => (
            <div key={t.className} className={styles.typeRow}>
              <p className={t.className}>{t.name}</p>
              <p className={styles.meta}>
                <code>.{t.className}</code> {t.spec}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Spacing, corners and shadows" figma="spacing/*, rounded corners/standard, effects">
        <div className={styles.columns}>
          <ul className={styles.stack}>
            {spacing.map(([token, px, figma]) => (
              <li key={token} className={styles.spaceRow}>
                <span className={styles.spaceBar} style={{ width: `var(${token})` }} />
                <code>{token}</code>
                <span className={styles.meta}>
                  {px} ({figma})
                </span>
              </li>
            ))}
          </ul>
          <ul className={styles.shadowList}>
            {shadows.map(([token, figma]) => (
              <li key={token} className={styles.shadowBox} style={{ boxShadow: `var(${token})` }}>
                <code>{token}</code>
                <span className={styles.meta}>{figma}</span>
              </li>
            ))}
            <li className={styles.shadowBox} style={{ borderRadius: "var(--radius-standard)" }}>
              <code>--radius-standard</code>
              <span className={styles.meta}>8px</span>
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Logos" figma="STERN logo (type, color, company)">
        <div className={styles.logoRow}>
          <div className={styles.logoBox}>
            <Logo width={213} />
          </div>
          <div className={`${styles.logoBox} ${styles.logoBoxDark}`}>
            <Logo color="white" width={142} />
          </div>
          <div className={styles.logoBox}>
            <Logo variant="monogram" width={54} />
          </div>
          <div className={`${styles.logoBox} ${styles.logoBoxDark}`}>
            <Logo variant="monogram" color="white" width={54} />
          </div>
        </div>
        <p className={styles.note}>
          This domain&apos;s company ({brand.id}). Raster files from Figma until the final logos arrive; where Figma
          has no white full logo (Offenbach) or no full logo (Rodgau), the monogram stands in.
        </p>
      </Section>

      <Section title="Icons" figma="icons, contact info, interface icons">
        <ul className={styles.iconGrid}>
          {Object.keys(ICON_SIZES).map((name) => (
            <li key={name} className={styles.iconCell}>
              <span className={styles.iconSlot}>
                <Icon name={name} color={GRADIENT_ICONS.has(name) ? "gradient" : "brand"} />
              </span>
              <code>{name}</code>
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          Icons are drawn with a CSS mask, so their colour comes from the brand tokens.
        </p>
      </Section>

      <Section title="Buttons" figma="pc primary button, pc secondary button, mobile buttons (hover state on mouse-over)">
        <div className={styles.row}>
          <Button>Primary Button</Button>
          <Button size="secondary">Secondary Button</Button>
          <Button variant="emergency">Emergency Contact</Button>
        </div>
        <div className={`${styles.row} ${styles.darkRow}`}>
          <Button variant="light">Book Consultation</Button>
          <Button variant="light" size="secondary">Discover Your Care Rights</Button>
          <Button variant="outline-light">Our Mission</Button>
        </div>
        <div className={styles.narrow}>
          <Button fullWidth>I Am Looking For Care In Offenbach</Button>
        </div>
      </Section>

      <Section title="Dividers" figma="divider, decoration line">
        <div className={styles.stack}>
          <Divider />
          <Divider>
            <Logo brand={left} variant="monogram" width={45} alt="" />
            <Logo variant="monogram" width={45} />
            <Logo brand={right} variant="monogram" width={45} alt="" />
          </Divider>
          <Divider>
            <Logo variant="monogram" width={45} />
          </Divider>
        </div>
      </Section>

      <Section title="Service tiles" figma="Treatment Care, Basic Care, Home Care, Domestic Help, preventative care, additional services">
        <div className={styles.row}>
          {services.map(([icon, label]) => (
            <ServiceTile key={icon} icon={icon} label={label} href={href("services", lang)} />
          ))}
        </div>
      </Section>

      <Section title="Call-to-action cards" figma="Consultation, News, Services">
        <div className={styles.cards3}>
          <CtaCard
            icon="consultation"
            text="Talk to a specialist and explore the best care options for you."
            buttonLabel="Book Consultation"
            href={href("contact", lang)}
          />
          <CtaCard
            tone="pale"
            icon="news"
            text="Stay informed with the latest updates and announcements."
            buttonLabel="Read Our News"
            href={href("news", lang)}
          />
          <CtaCard
            tone="blue"
            icon="additional-services"
            text="Discover our full range of care and support."
            buttonLabel="View Our Services"
            href={href("services", lang)}
          />
        </div>
      </Section>

      <Section title="Post cards" figma="blog post card pc (alignment = vertical / horizontal)">
        <div className={styles.cards2}>
          <PostCard
            image="/images/sample/nurse.png"
            title="Registered Nurse / Nursing Assistant (m/f/d)"
            author="By John Doe"
            date="September 22, 2025"
            excerpt="Are you looking for a new challenge in nursing? We are seeking qualified nurses and nursing assistants to strengthen our team in the field of outpatient care."
            href={href("careers", lang)}
            buttonLabel="Learn More"
          />
          <PostCard
            layout="horizontal"
            image="/images/sample/nurse.png"
            title="Registered Nurse / Nursing Assistant (m/f/d)"
            author="By John Doe"
            date="September 22, 2025"
            excerpt="Are you looking for a new challenge in nursing? We are seeking qualified nurses and nursing assistants to strengthen our team in the field of outpatient care."
            href={href("careers", lang)}
            buttonLabel="Learn More"
          />
        </div>
      </Section>

      <Section title="News page without posts" figma="not in Figma (components/EmptyState, news/NewsList.js)">
        <NewsList posts={[]} t={getNewsContent(lang)} lang={lang} />
      </Section>

      <Section title="Accordions" figma="Frame 131 (care pathway pages), Relief / Read More (care-rights articles)">
        <div className={styles.cards2}>
          <Accordion title="Personal Care, Done With Dignity">
            We support bathing, dressing, oral care, skincare, mobility and transfers, continence, and fall
            prevention. The goal isn’t to “take over”—it’s to steady the parts of the day that cost you energy or
            confidence, and protect the things you want to keep doing yourself.
          </Accordion>
          <Accordion title="Read More" size="small">
            The relief budget (Entlastungsbetrag) is separate from cash or in-kind care and is purpose-bound to
            recognized services (e.g., support in everyday life, household assistance via approved providers, or parts
            of outpatient care per §36 SGB XI).
          </Accordion>
        </div>
      </Section>

      <Section title="Contact info" figma="contact info (location, email, phone, fax, person)">
        <div className={styles.columns}>
          <div className={styles.stack}>
            <ContactInfo type="location">
              {c.street}, {c.city}
            </ContactInfo>
            <ContactInfo type="email" label="Email:" href={`mailto:${c.email}`}>
              {c.email}
            </ContactInfo>
            <ContactInfo type="phone" label="Phone:" href={c.phone.href}>
              {c.phone.label}
            </ContactInfo>
            <ContactInfo type="fax" label="Fax:">
              {c.fax}
            </ContactInfo>
            <ContactInfo type="person">Nursing service management: {c.management}</ContactInfo>
          </div>
          <div className={styles.contactBox}>
            <ContactInfo type="location" tone="white">
              {c.street}, {c.city}
            </ContactInfo>
            <ContactInfo type="email" tone="white" label="Email:" href={`mailto:${c.email}`}>
              {c.email}
            </ContactInfo>
            <ContactInfo type="phone" tone="white" label="Phone:" href={c.phone.href}>
              {c.phone.label}
            </ContactInfo>
          </div>
        </div>
      </Section>

      <Section title="Form fields" figma="text box, contact form, application form">
        <form className={styles.formDemo}>
          <FormField id="ds-first-name" label="Your Name" placeholder="First Name" labelPosition="left" />
          <FormField id="ds-email" label="Your Email" type="email" placeholder="Email Address" labelPosition="left" />
          <FormField id="ds-message" label="Your Message" as="textarea" placeholder="Your Message" labelPosition="left" />
          <div className={styles.columns}>
            <FormField id="ds-position" label="Position" placeholder="Open Position of Interest" />
            <FileUpload id="ds-cv" label="CV & Cover Letter" buttonLabel="Upload File" />
          </div>
        </form>
      </Section>

      <Section title="Panel and bullet list" figma="framed boxes (How we Care, Care Made for You), pointer">
        <Panel padding="medium">
          <h3 className="header-main">Our mission &amp; promise</h3>
          <BulletList
            className={styles.bullets}
            items={[
              "Dignity first. Care that treats every person as a person, not a case.",
              "Independence, preserved. We focus on abilities, routines, and the life you want.",
              "Here for families. Advice, respite, and weekend/day support when you need a break.",
            ]}
          />
        </Panel>
      </Section>
    </div>
  );
}
