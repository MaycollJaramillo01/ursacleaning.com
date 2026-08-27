export type OpeningHoursEntry = {
  days: readonly string[];
  opens: string;
  closes: string;
  display: string;
};

export const business = {
  businessName: "URSA Critical Facilities Cleaning",
  legalName: "URSA Critical Facilities Cleaning",
  ownerName: "",
  phone: "+16145990183",
  displayPhone: "(614) 599-0183",
  phoneOhio: "+16145990183",
  displayPhoneOhio: "(614) 599-0183",
  phoneLA: "+13107538964",
  displayPhoneLA: "(310) 753-8964",
  email: "ursacleaning23@gmail.com",
  streetAddress: "",
  city: "New Albany",
  state: "OH",
  postalCode: "43054",
  country: "US",
  latitude: "",
  longitude: "",
  serviceAreas: [
    "New Albany, OH",
    "Columbus, OH",
    "Central Ohio",
    "Los Angeles, CA",
  ] as const,
  openingHours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
      display: "Around-the-clock / 24-7 service",
    },
  ] as const satisfies readonly OpeningHoursEntry[],
  googleBusinessProfileUrl: "",
  googleMapsUrl: "",
  googleReviewUrl: "",
  facebookUrl: "",
  instagramUrl: "",
  youtubeUrl: "",
  whatsappNumber: "",
  whatsappMessage:
    "Hi URSA, I would like to request a facility assessment.",
  licenseNumber: "",
  insuranceText: "Licensed, bonded, and insured",
  yearsOfExperience: "",
} as const;

export const siteUrl = "https://www.ursacleaning.com";

export const cta = {
  primary: "Request Facility Assessment",
  primaryShort: "Request Assessment",
  callOhio: `Call Ohio ${business.displayPhoneOhio}`,
  callLA: `Call LA ${business.displayPhoneLA}`,
} as const;

export const hasPublicPhone = Boolean(business.phone && business.displayPhone);
export const hasPublicEmail = Boolean(business.email);
