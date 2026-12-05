import { COMPANY } from "@/data/site";
import type { ContactFormErrors, ContactFormValues } from "@/types/habaya";

export function buildWhatsAppUrl(
  message?: string,
  phoneNumber: string = COMPANY.whatsappNumber
): string {
  const base = `https://wa.me/${phoneNumber}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formatContactEnquiryMessage(values: ContactFormValues): string {
  const lines = [
    "Hello HABAYA,",
    "",
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phoneNumber.trim()}`,
    `Enquiry Type: ${values.enquiryType}`,
  ];

  if (values.branch && values.branch !== "General") {
    lines.push(`Branch: ${values.branch}`);
  }

  lines.push(`Message: ${values.message.trim()}`);

  return lines.join("\n");
}

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  const cleanedPhone = values.phoneNumber.replace(/[\s()-]/g, "");
  if (!cleanedPhone) {
    errors.phoneNumber = "Please enter your phone number.";
  } else if (!/^\+?\d{9,15}$/.test(cleanedPhone)) {
    errors.phoneNumber =
      "Please enter a valid Kenyan or international phone number (e.g. 0720203435).";
  }

  if (values.enquiryType !== "Shuttle" && values.enquiryType !== "Parcel") {
    errors.enquiryType = "Please select an enquiry type.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message or enquiry details.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please provide a few more details (at least 10 characters).";
  }

  return errors;
}
