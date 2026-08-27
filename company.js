/**
 * URSA Critical Facilities Cleaning — company.js
 * Master content file (adapted from the Will & Co. Painting template).
 *
 * Sources:
 * - https://www.ursacleaning.com/
 * - Audit: Auditoria-de-Sitio-Web-URSA-Critical-Facilities-Cleaning.pptx (27 Aug 2026)
 *
 * Fields the public site does not confirm are marked TODO CONFIRMAR.
 */

export const slugify = (text = "") =>
  String(text)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "service";

export const telRef = (phone = "") => {
  const clean = String(phone).replace(/[^\d+]/g, "");
  return clean ? `tel:${clean}` : "";
};

export const createWhatsAppUrl = (phone = "", message = "") => {
  const clean = String(phone).replace(/\D+/g, "");
  if (!clean) return "";
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
};

export const Company = "URSA Critical Facilities Cleaning";
export const LegalCompany = "URSA Critical Facilities Cleaning";
export const CustomerName = "URSA";
export const OwnerName = ""; // TODO CONFIRMAR: sitio no publica un nombre de dueña.

export const BaseURL = "https://www.ursacleaning.com/";
export const Domain = BaseURL;

export const Address = "New Albany, Ohio 43054";
export const PublicBusinessAddress = "New Albany, Ohio · Los Angeles, California";

export const PhoneName = "Ohio";
export const Phone2Name = "Los Angeles";
export const Phone = "(614) 599-0183";
export const Phone2 = "(310) 753-8964";
export const PhoneRef = telRef(Phone);
export const PhoneRef2 = telRef(Phone2);

export const WhatsAppMessage =
  "Hello URSA, I would like to request a facility assessment.";
export const whatsapp = "";

export const Mail = "ursacleaning23@gmail.com";
export const MailRef = Mail ? `mailto:${Mail}` : "";

export const Services =
  "Data center cleaning, cleanroom cleaning, medical facility cleaning, industrial cleaning, commercial janitorial, and emergency 24/7 cleaning";

export const Estimates = "Request Facility Assessment";
export const Payment = "Not specified";
export const Experience = "Licensed, Bonded & Insured";
export const Schedule = "Around-the-clock / 24-7 service";
export const Coverage =
  "New Albany, Columbus, Delaware, and six-county Central Ohio (Franklin, Licking, Fairfield, Delaware, Knox, Morrow). Los Angeles and SW California.";
export const LicenseNote = "Licensed, Bonded, and Insured";
export const LicenseNumber = "";
export const BilingualNote = "";
export const TypeOfService =
  "Critical Facilities Cleaning — data centers, medical, cleanroom, industrial, commercial janitorial, emergency";

export const Tagline = "The Quality is Reflected in our Work";
export const PositioningLine = "Critical Workers for Critical Facilities";

export const BrandColors = {
  primary: "#0B1F3A",
  primary_rgb: "11, 31, 58",
  secondary: "#071525",
  secondary_rgb: "7, 21, 37",
  accent: "#C9A227",
  accent_rgb: "201, 162, 39",
  burgundy: "#6F313F",
  burgundy_rgb: "111, 49, 63",
  neutral: "#F4F1EA",
  white: "#FFFFFF",
};

export const Areas = [
  "New Albany, OH",
  "Columbus, OH",
  "Delaware, OH",
  "Central Ohio",
  "Los Angeles, CA",
  "SW California",
];

export const facebook = "";
export const instagram = "";
export const google = "";
export const tiktok = "";
export const messenger = "";
export const yelp = "";
export const bbb = "";

export const DirectoryReviewItems = [];
export const GoogleReviewItems = [];

export const Phrase = [
  "Critical Facilities Cleaning in New Albany, Columbus & Los Angeles",
  "Data Center, Cleanroom, Medical & Industrial Cleaning",
  "Licensed, Bonded & Insured · 24/7 Coverage",
  "Critical Workers for Critical Facilities",
  "The Quality is Reflected in our Work",
];

export const Home = [
  "URSA Critical Facilities Cleaning is a premium, full-service commercial cleaning contractor providing around-the-clock service to New Albany, Columbus, Central Ohio, and Los Angeles.",
  "The work is built for specialized environments: medical facilities, data centers, cleanrooms, and other sterilized or controlled spaces — with commercial and industrial janitorial as supporting capability.",
];

export const About = [
  "URSA is a minority, female-owned business providing premium commercial cleaning and janitorial service. Each crew is trained and closely supervised by a building supervisor.",
  "Critical, medical, and cleanroom teams go through extensive training for specialized service. The company is fully licensed, bonded, and insured.",
];

export const Mission =
  "To deliver specialized cleaning for critical facilities with trained crews, supervision, and 24/7 availability that reduces operational risk.";

export const Vision =
  "To be the contractor facilities managers call for data centers, medical environments, and other controlled spaces in Central Ohio and Los Angeles.";

export const SN = {
  1: "Data Center Cleaning",
  2: "Cleanroom Cleaning",
  3: "Medical Facility Cleaning",
  4: "Industrial Cleaning",
  5: "Commercial Janitorial Services",
  6: "Emergency Cleaning Services",
};

export const SD = {
  1: "Controlled-environment cleaning for live data centers, server rooms, and raised-floor infrastructure in New Albany, Columbus, and Los Angeles.",
  2: "Specialized cleaning for sterilized rooms and other controlled environments that cannot use ordinary janitorial methods.",
  3: "Janitorial service designed around medical facilities, clinical spaces, and infection-control expectations.",
  4: "Industrial facility cleaning for plants and production environments, including after-hours and 24/7 windows.",
  5: "Premium commercial janitorial programs for offices, retail, and mixed campuses that still need a reliable daily standard.",
  6: "Around-the-clock emergency cleaning when a critical or commercial facility cannot wait for the next scheduled shift.",
};

export const ExSD = Object.fromEntries(
  Object.entries(SD).map(([key, value]) => [
    key,
    value.length > 120 ? `${value.slice(0, 120)}...` : value,
  ]),
);

export const ServicesByCategory = [
  {
    label: "Critical Environments",
    summary_slug: "data-center-cleaning",
    service_slugs: ["data-center-cleaning", "cleanroom-cleaning"],
  },
  {
    label: "Healthcare & Industrial",
    summary_slug: "medical-facility-cleaning",
    service_slugs: ["medical-facility-cleaning", "industrial-cleaning"],
  },
  {
    label: "Commercial Operations",
    summary_slug: "commercial-janitorial-services",
    service_slugs: [
      "commercial-janitorial-services",
      "emergency-cleaning-services",
    ],
  },
];

export const Badges = [
  Estimates,
  Experience,
  "24/7 Coverage",
  "Minority, Female-Owned",
  LicenseNote,
  "Ohio + Los Angeles",
];

export const ExAbout = `${About[0].slice(0, 145)}...`;
export const ExHome = `${Home[0].slice(0, 155)}...`;

const serviceCategoryMap = ServicesByCategory.reduce((map, category) => {
  category.service_slugs.forEach((serviceSlug) => {
    map[serviceSlug] = {
      category_slug: category.summary_slug,
      category_label: category.label,
    };
  });
  return map;
}, {});

export const ServicesList = Object.fromEntries(
  Object.entries(SN).map(([id, name]) => {
    const slug = slugify(name);
    const category = serviceCategoryMap[slug] || {
      category_slug: "general",
      category_label: "General",
    };

    return [
      slug,
      {
        id: Number(id),
        name,
        description: SD[id] || "",
        excerpt: ExSD[id] || "",
        slug,
        file: "/services",
        url: `/services/${slug}`,
        ...category,
      },
    ];
  }),
);

export const AllowedServiceSlugs = Object.keys(ServicesList);

export const ServicesDisplayList = Object.values(ServicesList).sort(
  (a, b) => a.id - b.id,
);

export const NavCopy = {
  home: "Home",
  about: "About",
  services: "Services",
  projects: "Projects",
  reviews: "Reviews",
  contact: "Contact",
  other_services: "Facility Services",
  cta: Estimates,
  cta_mobile: "Request Assessment",
  explore_service: "Explore Service",
  view_services: "View Services",
  contact_today: Estimates,
  leave_review: "Leave a Review",
  read_reviews: "Read Reviews",
};

export const WhyChoose = {
  eyebrow: "Critical Facilities Cleaning",
  title_pre: "Why Choose",
  intro:
    "URSA combines specialized training, building-supervisor oversight, licensed-bonded-insured coverage, and 24/7 availability for facilities that cannot treat sanitation as a commodity.",
  cards: [
    {
      title: "Critical-environment competence",
      text: "Data centers, medical facilities, and cleanrooms are the core — not a footnote on a generic janitorial site.",
    },
    {
      title: "Trained, supervised crews",
      text: "Every crew is trained and closely supervised by an experienced building supervisor.",
    },
    {
      title: "Ready to start?",
      text: "Request a facility assessment for Ohio or Los Angeles. Emergency work: call the regional line.",
      btn: { href: "/contact", text: Estimates },
    },
  ],
};
