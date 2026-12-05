import type {
  BranchLocation,
  NavItem,
  ServiceItem,
  ValuePillar,
} from "@/types/habaya";

export const COMPANY = {
  name: "HABAYA",
  legalName: "HABAYA Shuttle & Logistics",
  siteUrl: "https://www.habayacoach.co.ke",
  category: "Shuttle & Logistics",
  phoneDisplay: "0720203435",
  phoneHref: "tel:+254720203435",
  phoneInternational: "+254720203435",
  whatsappNumber: "254720203435",
  shortDescription:
    "Providing passenger shuttle transportation and branch parcel services between Meru and Garissa Town, with branches in Garissa Town, Laare and Maua.",
} as const;

export const SECONDARY_CONTACT = {
  name: "Purity Baariu",
  phoneDisplay: "0105819846",
  phoneHref: "tel:+254105819846",
  whatsappNumber: "254105819846",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: "garissa",
    group: "Garissa Branch",
    name: "Garissa Town",
    previewLabel: "Garissa Town (Uchumi Rd)",
    address: "Uchumi Rd",
    phoneDisplay: COMPANY.phoneDisplay,
    phoneHref: COMPANY.phoneHref,
    whatsappMessage:
      "Hello HABAYA, I would like to make an enquiry regarding the Garissa Town branch (Uchumi Rd).",
  },
  {
    id: "laare",
    group: "Meru Branch",
    name: "Laare",
    previewLabel: "Laare (Opp Equity)",
    address: "Opp Equity",
    phoneDisplay: COMPANY.phoneDisplay,
    phoneHref: COMPANY.phoneHref,
    whatsappMessage:
      "Hello HABAYA, I would like to make an enquiry regarding the Meru branch at Laare (Opp Equity).",
  },
  {
    id: "maua",
    group: "Meru Branch",
    name: "Maua Town",
    previewLabel: "Maua Town",
    address: "Maua Town",
    phoneDisplay: COMPANY.phoneDisplay,
    phoneHref: COMPANY.phoneHref,
    whatsappMessage:
      "Hello HABAYA, I would like to make an enquiry regarding the Meru branch at Maua Town.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "shuttle",
    anchor: "shuttle-services",
    title: "Shuttle Services",
    shortDescription:
      "Provide convenient passenger transportation connecting our service locations.",
    detailedDescription:
      "HABAYA offers passenger shuttle transportation operating between Meru and Garissa Town, serving customers through our Garissa Town branch on Uchumi Rd and our Meru branches in Laare and Maua Town.",
    highlights: [
      "Passenger transport operating between Meru and Garissa Town",
      "Branches at Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town",
      "Direct assistance via phone or WhatsApp for travel enquiries",
    ],
    imageSrc: "/images/habaya-probox.jpg",
    imageAlt:
      "HABAYA branded white Toyota Probox passenger shuttle vehicle",
    ctaLabel: "Enquire About Shuttle Travel",
    enquiryType: "Shuttle",
  },
  {
    id: "parcel",
    anchor: "parcel-logistics",
    title: "Parcel & Logistics",
    shortDescription:
      "A convenient way to send and receive parcels through our branch locations.",
    detailedDescription:
      "Send and receive parcels smoothly through our dedicated branches in Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town. Contact your nearest branch to confirm drop off and collection details with our team before visiting.",
    highlights: [
      "Convenient parcel drop off and collection across our branches",
      "Accessible town centre branches for senders and recipients",
      "Clear communication directly with branch support",
    ],
    imageSrc: "/images/habaya-canter.jpg",
    imageAlt:
      "HABAYA branded white Canter logistics truck for parcel transport",
    ctaLabel: "Enquire About Parcel Services",
    enquiryType: "Parcel",
  },
];

export const VEHICLE_SHOWCASE = [
  {
    id: "matatu",
    title: "Kenyan Shuttle Matatu",
    role: "Passenger Shuttle Services",
    imageSrc: "/images/habaya-shuttle-matatu.jpg",
    imageAlt: "HABAYA branded Kenyan passenger shuttle matatu",
    cover: true,
  },
  {
    id: "probox",
    title: "Toyota Probox",
    role: "Passenger & Light Parcel Services",
    imageSrc: "/images/habaya-probox.jpg",
    imageAlt: "HABAYA branded white Toyota Probox vehicle",
    cover: false,
  },
  {
    id: "canter",
    title: "Canter Logistics Truck",
    role: "Parcel & Logistics Services",
    imageSrc: "/images/habaya-canter.jpg",
    imageAlt: "HABAYA branded white Canter logistics truck",
    cover: false,
  },
] as const;

export const WHY_CHOOSE_PILLARS: ValuePillar[] = [
  {
    id: "locations",
    title: "Convenient service locations",
    description:
      "Accessible branches in Garissa Town (Uchumi Rd) and Meru branches in Laare (Opp Equity) and Maua Town.",
    iconName: "map-pin",
  },
  {
    id: "services",
    title: "Passenger and parcel services",
    description:
      "Combined shuttle transportation and branch parcel handling tailored for daily needs.",
    iconName: "package",
  },
  {
    id: "support",
    title: "Accessible customer support",
    description:
      "Speak directly with our team by phone or visit any branch location for straightforward assistance.",
    iconName: "headphones",
  },
  {
    id: "communication",
    title: "Easy communication",
    description:
      "Reach us quickly through phone calls or WhatsApp enquiries with clear, direct responses.",
    iconName: "message-circle",
  },
];

export const ABOUT_CONTENT = {
  heading: "About HABAYA",
  intro:
    "HABAYA is a shuttle and logistics business providing passenger transportation and parcel services. Operating between Meru and Garissa Town, we serve customers through our Garissa branch on Uchumi Rd and our Meru branches in Laare and Maua.",
  missionTitle: "Our Mission",
  mission:
    "To provide convenient and accessible passenger and parcel services to the communities we serve.",
  visionTitle: "Our Vision",
  vision:
    "To become a trusted name in shuttle transportation and logistics.",
} as const;
