import { business, siteUrl } from "@/config/business";
import { services } from "@/content/en";

export function LocalBusinessSchema() {
  const sameAs = [
    business.googleBusinessProfileUrl,
    business.facebookUrl,
    business.instagramUrl,
    business.youtubeUrl,
  ].filter(Boolean);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    "@id": `${siteUrl}/#business`,
    name: business.businessName,
    url: siteUrl,
    description:
      "Critical facilities cleaning for data centers, medical facilities, cleanrooms, industrial sites, and commercial buildings in Central Ohio and Los Angeles.",
    image: `${siteUrl}/images/projects/ursa-server-room.jpg`,
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    openingHoursSpecification: business.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Critical facilities cleaning services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${siteUrl}/services/${service.slug}`,
        },
      })),
    },
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.email ? { email: business.email } : {}),
    ...(business.licenseNumber ? { identifier: business.licenseNumber } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
