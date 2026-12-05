export type EnquiryType = "Shuttle" | "Parcel";

export interface NavItem {
  label: string;
  href: string;
}

export interface BranchLocation {
  id: string;
  group: string;
  name: string;
  previewLabel: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappMessage: string;
}

export interface ServiceItem {
  id: string;
  anchor: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  enquiryType: EnquiryType;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconName: "map-pin" | "package" | "headphones" | "message-circle";
}

export interface ContactFormValues {
  fullName: string;
  phoneNumber: string;
  enquiryType: EnquiryType;
  branch: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;
