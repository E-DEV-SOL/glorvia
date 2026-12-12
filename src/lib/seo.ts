import {
  BRAND_INFO,
  SCHEMA_ORG_METADATA,
  SEO_METADATA,
  SERVICES_CONTENT,
} from "@/data/site-content";

export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    SEO_METADATA.siteUrl,
  ];

  for (const candidate of candidates) {
    if (candidate && /^https?:\/\//i.test(candidate)) {
      return candidate.replace(/\/+$/, "");
    }
  }

  return "https://glorviamedia.com";
}

export function buildStructuredDataGraph() {
  const siteUrl = getSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": SCHEMA_ORG_METADATA["@type"],
        "@id": orgId,
        name: SCHEMA_ORG_METADATA.name,
        alternateName: SCHEMA_ORG_METADATA.alternateName,
        description: SCHEMA_ORG_METADATA.description,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${SCHEMA_ORG_METADATA.logo}`,
        },
        image: `${siteUrl}${SCHEMA_ORG_METADATA.image}`,
        sameAs: SCHEMA_ORG_METADATA.sameAs,
        knowsLanguage: SCHEMA_ORG_METADATA.knowsLanguage,
        areaServed: SCHEMA_ORG_METADATA.areaServed,
        address: SCHEMA_ORG_METADATA.address,
        contactPoint: SCHEMA_ORG_METADATA.contactPoint,
        serviceType: SCHEMA_ORG_METADATA.serviceType,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${BRAND_INFO.name} Services`,
          itemListElement: SERVICES_CONTENT.items.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${service.title} — ${service.category}`,
              serviceType: service.category,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: BRAND_INFO.name,
        alternateName: SCHEMA_ORG_METADATA.alternateName,
        description: SEO_METADATA.description,
        inLanguage: SCHEMA_ORG_METADATA.knowsLanguage,
        publisher: {
          "@id": orgId,
        },
      },
    ],
  };
}
