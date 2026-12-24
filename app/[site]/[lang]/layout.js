import Script from "next/script";
import { DM_Sans, DM_Serif_Text } from "next/font/google";
import { notFound } from "next/navigation";
import { brandIds, hasBrand, brandStyleVars } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { locales, hasLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { isStaticExport } from "@/lib/static-export";
import { a11yBootScript } from "@/lib/a11y";
import { getResourcesContent } from "@/content/resources";
import { getDictionary } from "@/dictionaries";
import { getHomeContent } from "@/content/home";
import { siteUrlFor, describe } from "@/lib/seo";
import BrandProvider from "@/components/BrandProvider/BrandProvider";
import LocalSiteLinks from "@/components/LocalSiteLinks/LocalSiteLinks";
import TopBar from "@/components/TopBar/TopBar";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "@/styles/tokens.css";
import "@/styles/base.css";

// Fonts are downloaded at build time and served from this site (no requests to Google: GDPR).
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerifText = DM_Serif_Text({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-serif-text",
  display: "swap",
});

/* Every page exists once per company (the domain picks it, see proxy.node.js) and language. */
export function generateStaticParams() {
  const only = process.env.NEXT_PUBLIC_BRAND; // a static build is one company's
  if (isStaticExport && !hasBrand(only)) throw new Error(`NEXT_PUBLIC_BRAND is "${only}". Use one of: ${brandIds.join(", ")}.`);
  const sites = isStaticExport ? [only] : brandIds;
  return sites.flatMap((site) => locales.map((lang) => ({ site, lang })));
}

/* Defaults for every page; each page adds its own title, description, canonical
   URL and language versions through pageMetadata() (lib/seo.js). */
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const brand = await getBrand();
  return {
    metadataBase: new URL(siteUrlFor(brand)),
    title: { default: brand.companyName, template: `%s | ${brand.shortName}` },
    description: describe(getHomeContent(lang).hero.text),
    applicationName: brand.companyName,
    icons: {
      icon: [
        { url: `${brand.iconFolder}/favicon-16x16.png`, sizes: "16x16", type: "image/png" },
        { url: `${brand.iconFolder}/favicon-32x32.png`, sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: `${brand.iconFolder}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
    },
    manifest: `${brand.iconFolder}/site.webmanifest`,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function RootLayout({ children, params }) {
  const { site, lang } = await params;
  if (!hasBrand(site) || !hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const brand = await getBrand();

  const resources = getResourcesContent(lang);
  const navItems = [
    { label: dict.nav.about, href: href("about", lang) },
    { label: dict.nav.services, href: href("services", lang) },
    {
      label: dict.nav.resources,
      children: [
        { label: dict.nav.news, href: href("news", lang) },
        { label: resources.metaTitle, href: href("resources", lang) },
        ...resources.forms.map((form) => ({ label: form.menu, note: `${form.issuer}, ${form.pdf ? "PDF" : resources.website}`, href: form.href, external: resources.newTab })),
      ],
    },
    { label: dict.nav.contact, href: href("contact", lang) },
    { label: dict.nav.careers, href: href("careers", lang) },
  ];

  const footerLinks = [
    { label: dict.footer.privacy, href: href("privacy", lang) },
    { label: dict.footer.cookies, href: href("cookies", lang) },
    { label: dict.footer.legalNotice, href: href("legalNotice", lang) },
    { label: dict.footer.accessibility, href: href("accessibility", lang) },
    { label: dict.footer.feedback, href: href("feedback", lang) },
    { label: dict.footer.sitemap, href: href("sitemap", lang) },
  ];

  return (
    <html
      lang={lang}
      className={`${dmSans.variable} ${dmSerifText.variable}`}
      style={brandStyleVars(brand)}
      suppressHydrationWarning
    >
      <head>
        <Script id="a11y-boot" strategy="beforeInteractive">
          {a11yBootScript}
        </Script>
      </head>
      <body>
        <BrandProvider brandId={brand.id}>
          <LocalSiteLinks />
          <a href="#main" className="skip-link">
            {dict.skipToContent}
          </a>
          <TopBar lang={lang} dict={dict} brand={brand} />
          <Header items={navItems} homeHref={href("home", lang)} labels={dict.header} />
          <main id="main">{children}</main>
          <Footer
            links={footerLinks}
            copyright={dict.footer.copyright.replace("{company}", (lang === "en" && brand.companyNameEn) || brand.companyName)}
            homeHref={href("home", lang)}
            homeLabel={dict.header.home}
          />
        </BrandProvider>
      </body>
    </html>
  );
}