export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  category: "Critical" | "Healthcare" | "Industrial" | "Commercial";
  scope: readonly string[];
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    slug: "data-center-cleaning",
    name: "Data Center Cleaning",
    shortDescription:
      "Controlled-environment cleaning for live data centers, server rooms, and raised-floor infrastructure.",
    description:
      "Data center cleaning is a primary URSA service, not a side note. Crews are trained for occupied critical environments: access procedures, supervised work, raised-floor care, and quality checks that protect uptime instead of interrupting it.",
    image: "/images/projects/ursa-server-room.jpg",
    imageAlt:
      "Server room environment after critical facilities cleaning by URSA",
    category: "Critical",
    scope: [
      "Raised-floor and subfloor cleaning",
      "Server room and cage interiors",
      "Post-construction and ongoing maintenance",
      "Work in active, occupied facilities",
    ],
  },
  {
    slug: "cleanroom-cleaning",
    name: "Cleanroom Cleaning",
    shortDescription:
      "Specialized cleaning for sterilized rooms and other controlled environments that cannot tolerate ordinary janitorial methods.",
    description:
      "Cleanroom and sterilized environments require trained crews, documented process, and supervision. URSA staffs that work with building supervisors who stay accountable for the result — not a generic after-hours crew.",
    image: "/images/projects/cleanroom.jpg",
    imageAlt: "Controlled laboratory environment requiring specialized cleaning",
    category: "Critical",
    scope: [
      "Controlled-environment protocols",
      "Sterilized and specialized rooms",
      "Supervised crew deployment",
      "Quality inspection after service",
    ],
  },
  {
    slug: "medical-facility-cleaning",
    name: "Medical Facility Cleaning",
    shortDescription:
      "Janitorial service designed around medical facilities, clinical spaces, and the infection-control expectations that come with them.",
    description:
      "Medical facilities need more than office cleaning. URSA trains crews for clinical environments and keeps a building supervisor on the work so the standard holds from shift to shift.",
    image: "/images/projects/medical-facility.jpg",
    imageAlt: "Medical ward prepared for specialized facility cleaning",
    category: "Healthcare",
    scope: [
      "Clinical and medical spaces",
      "Trained medical-environment crews",
      "Building supervisor oversight",
      "Recurring and emergency coverage",
    ],
  },
  {
    slug: "industrial-cleaning",
    name: "Industrial Cleaning",
    shortDescription:
      "Industrial facility cleaning for plants, production floors, and other high-demand commercial environments.",
    description:
      "Industrial sites ask for scheduling discipline, safety awareness, and crews that can work around operations. URSA provides that as a licensed, bonded, and insured contractor — with 24/7 availability when the work cannot wait for business hours.",
    image: "/images/projects/industrial.jpg",
    imageAlt: "Large industrial facility interior requiring specialized cleaning",
    category: "Industrial",
    scope: [
      "Production and industrial floors",
      "After-hours and 24/7 scheduling",
      "Safety-conscious crew deployment",
      "Recurring facility programs",
    ],
  },
  {
    slug: "commercial-janitorial-services",
    name: "Commercial Janitorial Services",
    shortDescription:
      "Premium commercial janitorial programs for offices, retail, and other facilities that still need a reliable daily standard.",
    description:
      "Commercial janitorial is a supporting capability, not the whole identity. URSA delivers it with the same licensed, bonded, insured, and supervised model used on critical sites — useful for campuses that mix offices with higher-spec spaces.",
    image: "/images/projects/commercial-janitorial.jpg",
    imageAlt: "Commercial interior floor care as part of a janitorial program",
    category: "Commercial",
    scope: [
      "Offices, retail, and mixed campuses",
      "Customized janitorial programs",
      "Supervised crews",
      "Ohio and Los Angeles coverage",
    ],
  },
  {
    slug: "emergency-cleaning-services",
    name: "Emergency Cleaning Services",
    shortDescription:
      "Around-the-clock emergency cleaning when a critical or commercial facility cannot wait for the next scheduled shift.",
    description:
      "URSA advertises around-the-clock service for a reason. Emergency work is staffed, supervised, and available in Central Ohio and Los Angeles — the same trained crews used on planned critical-environment work, not a last-minute generic vendor.",
    image: "/images/projects/emergency-cleaning.jpg",
    imageAlt: "Hospital emergency entrance representing after-hours facility response",
    category: "Commercial",
    scope: [
      "24/7 emergency response",
      "Occupied and active facilities",
      "Ohio: (614) 599-0183",
      "Los Angeles: (310) 753-8964",
    ],
  },
] as const satisfies readonly Service[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceGroups = [
  {
    name: "Critical Environments",
    description:
      "Data centers, cleanrooms, and other controlled spaces where ordinary janitorial work is not enough.",
    slugs: ["data-center-cleaning", "cleanroom-cleaning"],
  },
  {
    name: "Healthcare & Industrial",
    description:
      "Medical facilities and industrial sites that need trained crews and a supervisor on the work.",
    slugs: ["medical-facility-cleaning", "industrial-cleaning"],
  },
  {
    name: "Commercial Operations",
    description:
      "Day-to-day janitorial programs and emergency coverage that keep facilities running.",
    slugs: ["commercial-janitorial-services", "emergency-cleaning-services"],
  },
] as const;

export type Project = {
  title: string;
  category: string;
  image: string;
  alt: string;
  aspect: "landscape" | "portrait" | "square";
};

export const projects: readonly Project[] = [
  {
    title: "Critical server environment",
    category: "Data Center Cleaning",
    image: "/images/projects/ursa-server-room.jpg",
    alt: "Server room after critical facilities cleaning",
    aspect: "landscape",
  },
  {
    title: "New Albany, Ohio",
    category: "Central Ohio coverage",
    image: "/images/projects/new-albany.jpg",
    alt: "Aerial view of New Albany, Ohio, URSA's Central Ohio base",
    aspect: "landscape",
  },
  {
    title: "Data center aisle",
    category: "Critical environments",
    image: "/images/projects/data-center.jpg",
    alt: "Data center corridor between server racks",
    aspect: "landscape",
  },
  {
    title: "Controlled laboratory",
    category: "Cleanroom Cleaning",
    image: "/images/projects/cleanroom.jpg",
    alt: "Laboratory workstation in a controlled environment",
    aspect: "portrait",
  },
  {
    title: "Medical facility",
    category: "Medical Facility Cleaning",
    image: "/images/projects/medical-facility.jpg",
    alt: "Hospital ward prepared for specialized cleaning",
    aspect: "landscape",
  },
  {
    title: "Industrial plant",
    category: "Industrial Cleaning",
    image: "/images/projects/industrial.jpg",
    alt: "Industrial warehouse interior",
    aspect: "landscape",
  },
  {
    title: "Commercial interiors",
    category: "Commercial Janitorial",
    image: "/images/projects/commercial-janitorial.jpg",
    alt: "Commercial floor care in progress",
    aspect: "landscape",
  },
  {
    title: "Emergency coverage",
    category: "24/7 response",
    image: "/images/projects/emergency-cleaning.jpg",
    alt: "Emergency entrance of a medical facility",
    aspect: "portrait",
  },
] as const;

export const content = {
  locale: "en-US",
  home: {
    eyebrow: "New Albany · Columbus · Los Angeles",
    title: "Critical workers for critical facilities.",
    intro:
      "Specialized cleaning for data centers, medical facilities, cleanrooms, and other controlled environments — with 24/7 coverage in Central Ohio and Los Angeles.",
  },
  about: {
    title: "The quality is reflected in our work.",
    body: "URSA Critical Facilities Cleaning is a minority, female-owned contractor providing premium commercial cleaning for medical facilities, data centers, and other specialized environments. Licensed, bonded, and insured — with trained crews and a building supervisor on the work.",
  },
} as const;

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
