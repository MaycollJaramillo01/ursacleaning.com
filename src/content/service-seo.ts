import type { ServiceSlug } from "@/content/en";

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceSeoContent = {
  title: string;
  description: string;
  localHeading: string;
  localDescription: string;
  planningNote: string;
  faqs: readonly ServiceFaq[];
};

export const serviceSeo: Record<ServiceSlug, ServiceSeoContent> = {
  "data-center-cleaning": {
    title: "Data Center Cleaning in New Albany & Columbus, Ohio",
    description:
      "Data center and server-room cleaning for live critical environments in New Albany, Columbus, and Central Ohio. Also serving Los Angeles. Request a facility assessment from URSA.",
    localHeading: "Data center cleaning built for New Albany and Columbus",
    localDescription:
      "New Albany and Columbus sit on real data-center demand. URSA treats that work as a primary service: controlled-environment procedures, access to live facilities, supervised crews, and quality checks — not a paragraph on a homepage.",
    planningNote:
      "Tell us the facility type, whether the room is occupied, the approximate size, and whether this is planned maintenance or emergency work. Those details start a real assessment.",
    faqs: [
      {
        question: "How is data center cleaning different from office cleaning?",
        answer:
          "Data centers are occupied critical environments. The work has to respect raised floors, equipment, access rules, and uptime. URSA trains crews for that setting and keeps a building supervisor accountable for the result.",
      },
      {
        question: "Can URSA clean an active, occupied data center?",
        answer:
          "Yes. The company is set up for around-the-clock service in live facilities, including post-construction turnovers and recurring maintenance, subject to the site's access procedures.",
      },
      {
        question: "Do you serve New Albany and Columbus, Ohio?",
        answer:
          "Yes. Central Ohio — including New Albany, Columbus, Delaware, and the six-county area of Franklin, Licking, Fairfield, Delaware, Knox, and Morrow — is a primary market. Call (614) 599-0183.",
      },
    ],
  },
  "cleanroom-cleaning": {
    title: "Cleanroom Cleaning | URSA Critical Facilities Cleaning",
    description:
      "Cleanroom and sterilized-environment cleaning with trained, supervised crews in Central Ohio and Los Angeles. Request a facility assessment.",
    localHeading: "Controlled-environment cleaning, not generic janitorial",
    localDescription:
      "Cleanrooms and sterilized rooms fail when the process is improvised. URSA staffs this work with crews trained for specialized environments and a building supervisor who stays on the result.",
    planningNote:
      "Share the environment type, any site SOPs, PPE expectations, and whether the space will be occupied during service.",
    faqs: [
      {
        question: "What is critical facilities cleaning?",
        answer:
          "It is specialized cleaning for environments where contamination, downtime, or an untrained crew creates operational risk — data centers, medical spaces, cleanrooms, and other controlled rooms.",
      },
      {
        question: "Can you work under a facility's own SOPs?",
        answer:
          "Yes. URSA is set up to work inside a site's access, PPE, and process requirements. Confirm those details on the assessment so the crew is briefed before arrival.",
      },
      {
        question: "Is this available in Los Angeles as well as Ohio?",
        answer:
          "Yes. URSA operates in Central Ohio and in the Los Angeles area. Use (310) 753-8964 for California and (614) 599-0183 for Ohio.",
      },
    ],
  },
  "medical-facility-cleaning": {
    title: "Medical Facility Cleaning in Ohio and Los Angeles",
    description:
      "Medical and clinical facility cleaning with trained crews and building-supervisor oversight. Serving Central Ohio and Los Angeles. Request a facility assessment.",
    localHeading: "Medical environments need a trained crew, not a generic shift",
    localDescription:
      "URSA's medical work is part of the same critical-facilities offering: extensive training, close supervision, and licensed, bonded, insured coverage for facilities that cannot treat sanitation as a commodity.",
    planningNote:
      "Include facility type, occupied vs. vacant, required documentation (COI, SOPs), and whether you need recurring service or a one-time turnover.",
    faqs: [
      {
        question: "Are crews trained specifically for medical facilities?",
        answer:
          "Yes. URSA states that critical, medical, and cleanroom teams go through extensive training, with each crew supervised by a building supervisor.",
      },
      {
        question: "Can you provide a certificate of insurance?",
        answer:
          "URSA is licensed, bonded, and insured. COI requests should be made during the assessment so coverage can be confirmed for the site.",
      },
      {
        question: "Do you offer 24/7 medical-facility coverage?",
        answer:
          "Around-the-clock and emergency service is part of the published offering for Central Ohio and Los Angeles.",
      },
    ],
  },
  "industrial-cleaning": {
    title: "Industrial Cleaning | URSA Critical Facilities Cleaning",
    description:
      "Industrial facility cleaning with 24/7 scheduling for Central Ohio and Los Angeles. Licensed, bonded, and insured. Request a facility assessment.",
    localHeading: "Industrial sites that still need a accountable contractor",
    localDescription:
      "Industrial cleaning at URSA sits next to the critical-environment work: same licensed, bonded, insured model, same supervised crews, and scheduling that can run outside a day shift when production cannot stop.",
    planningNote:
      "Describe the facility, access windows, safety requirements, and whether you need a recurring program or a project-based turnover.",
    faqs: [
      {
        question: "Can industrial work be scheduled around operations?",
        answer:
          "Yes. URSA offers around-the-clock service so industrial and commercial sites can plan after-hours or emergency windows.",
      },
      {
        question: "Is URSA licensed, bonded, and insured?",
        answer:
          "Yes. That is a published claim on the current company site and should be treated as a baseline requirement for any industrial or critical facility contract.",
      },
      {
        question: "Which Ohio counties do you cover?",
        answer:
          "The published Central Ohio coverage includes Franklin, Licking, Fairfield, Delaware, Knox, and Morrow counties, including New Albany, Columbus, and Delaware.",
      },
    ],
  },
  "commercial-janitorial-services": {
    title: "Commercial Janitorial Services in Ohio and Los Angeles",
    description:
      "Premium commercial janitorial programs from a critical-facilities contractor. New Albany, Columbus, Central Ohio, and Los Angeles. Request a facility assessment.",
    localHeading: "Commercial janitorial as a supporting capability",
    localDescription:
      "URSA is not a generic office-cleaning brand. Commercial janitorial is available for campuses and facilities that still need a daily standard — delivered with the same supervised, insured model used on higher-spec rooms.",
    planningNote:
      "Share location (Ohio or LA), facility type, approximate size, and whether you need nights, weekends, or 24/7 coverage.",
    faqs: [
      {
        question: "Is URSA only for data centers?",
        answer:
          "No. Data centers, medical facilities, and cleanrooms are the specialized core. Commercial, industrial, retail, and emergency janitorial are also in the published service mix.",
      },
      {
        question: "Do you serve Los Angeles?",
        answer:
          "Yes. URSA operates in the Los Angeles area and SW California with the same quality standard as Central Ohio. Call (310) 753-8964.",
      },
      {
        question: "Who supervises the crew?",
        answer:
          "Each cleaning crew is closely supervised by a trained building supervisor. That is part of how URSA presents the service.",
      },
    ],
  },
  "emergency-cleaning-services": {
    title: "Emergency Cleaning Services | 24/7 URSA Response",
    description:
      "Around-the-clock emergency cleaning for critical and commercial facilities in Central Ohio and Los Angeles. Call (614) 599-0183 or (310) 753-8964.",
    localHeading: "When the facility cannot wait for the next scheduled shift",
    localDescription:
      "Emergency cleaning is staffed as part of URSA's around-the-clock model — the same trained, supervised crews used on planned critical work, available in Ohio and Los Angeles.",
    planningNote:
      "If this is an emergency, call the regional line first. Ohio: (614) 599-0183. Los Angeles: (310) 753-8964. The form is for assessments that can wait for a written follow-up.",
    faqs: [
      {
        question: "Does URSA offer 24/7 or emergency service?",
        answer:
          "Yes. The company publishes around-the-clock and emergency service for New Albany, Columbus, Central Ohio, and Los Angeles.",
      },
      {
        question: "Which number should I call?",
        answer:
          "Ohio and Central Ohio: (614) 599-0183. Los Angeles and SW California: (310) 753-8964.",
      },
      {
        question: "Can emergency work happen in an occupied facility?",
        answer:
          "URSA is positioned for occupied critical environments. Confirm access, PPE, and any site SOPs when you call so the responding crew is briefed.",
      },
    ],
  },
};

export function getServiceSeo(slug: ServiceSlug) {
  return serviceSeo[slug];
}
