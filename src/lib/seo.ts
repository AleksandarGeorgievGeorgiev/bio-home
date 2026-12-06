import site from "../data/site.json";

/** /kontakti.html → /kontakti, /index.html → / (build.format = "file") */
export function cleanPath(pathname: string) {
  const p = pathname.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/(.)\/$/, "$1");
  return p || "/";
}

export function absoluteUrl(path: string, base: URL | string | undefined) {
  return new URL(path, base ?? "https://biohomebg.com").toString();
}

export type Crumb = { name: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[], base: URL | undefined) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Начало", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href, base),
    })),
  };
}

export function businessSchema(base: URL | undefined) {
  const url = absoluteUrl("/", base);
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${url}#business`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url,
    logo: absoluteUrl("/logo.png", base),
    image: absoluteUrl("/og.png", base),
    telephone: site.phones[0],
    ...(site.email ? { email: site.email } : {}),
    priceRange: "€€",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressRegion: "Видин",
      addressCountry: "BG",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
    hasMap: `https://www.openstreetmap.org/?mlat=${site.address.lat}&mlon=${site.address.lng}#map=18/${site.address.lat}/${site.address.lng}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:00",
      },
    ],
    areaServed: site.serviceTowns.map((name) => ({ "@type": "City", name })),
    knowsAbout: ["климатици", "термопомпи", "монтаж на климатици", "профилактика на климатици"],
  };
}
