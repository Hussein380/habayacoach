import { BRANCH_LOCATIONS, COMPANY, SECONDARY_CONTACT, SERVICES } from "@/data/site";

export const DEFAULT_OG_IMAGE = {
  url: "/images/habaya-shuttle-matatu.jpg",
  width: 1200,
  height: 900,
  alt: "HABAYA Shuttle and Logistics Kenyan passenger shuttle matatu",
};

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${COMPANY.siteUrl}/#organization`,
    name: COMPANY.legalName,
    alternateName: ["HABAYA", "Habaya Coach", "Habaya Shuttle"],
    url: COMPANY.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${COMPANY.siteUrl}/images/logo.png`,
    },
    image: [
      `${COMPANY.siteUrl}/images/habaya-shuttle-matatu.jpg`,
      `${COMPANY.siteUrl}/images/habaya-probox.jpg`,
      `${COMPANY.siteUrl}/images/habaya-canter.jpg`,
    ],
    description:
      "HABAYA Shuttle and Logistics provides passenger shuttle transportation and parcel delivery services operating between Meru and Garissa Town, with branches in Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town.",
    telephone: COMPANY.phoneInternational,
    areaServed: [
      { "@type": "City", name: "Garissa Town" },
      { "@type": "AdministrativeArea", name: "Meru County" },
      { "@type": "City", name: "Maua Town" },
      { "@type": "Place", name: "Laare" },
      { "@type": "Country", name: "Kenya" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phoneInternational,
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
      {
        "@type": "ContactPoint",
        name: SECONDARY_CONTACT.name,
        telephone: "+254105819846",
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
    ],
    department: BRANCH_LOCATIONS.map((branch) => ({
      "@type": "LocalBusiness",
      name: `HABAYA ${branch.name}`,
      telephone: COMPANY.phoneInternational,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.name,
        addressCountry: "KE",
      },
    })),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${COMPANY.siteUrl}/#website`,
    name: COMPANY.name,
    alternateName: "Habaya Coach",
    url: COMPANY.siteUrl,
    inLanguage: "en-KE",
    publisher: {
      "@id": `${COMPANY.siteUrl}/#organization`,
    },
  };
}

export function buildServicesSchema() {
  return SERVICES.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.detailedDescription,
    provider: {
      "@id": `${COMPANY.siteUrl}/#organization`,
    },
    areaServed: ["Meru", "Garissa Town", "Laare", "Maua Town"],
    url: `${COMPANY.siteUrl}/services#${service.anchor}`,
  }));
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${COMPANY.siteUrl}${item.path}`,
    })),
  };
}
