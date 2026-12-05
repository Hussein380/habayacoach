"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MessageSquare,
  Package,
  RotateCcw,
  Users,
} from "lucide-react";
import { BRANCH_LOCATIONS, COMPANY, SECONDARY_CONTACT } from "@/data/site";
import {
  buildWhatsAppUrl,
  formatContactEnquiryMessage,
  validateContactForm,
} from "@/lib/contact";
import type {
  ContactFormErrors,
  ContactFormValues,
  EnquiryType,
} from "@/types/habaya";

interface ContactFormProps {
  initialBranch?: string;
  initialType?: EnquiryType;
}

export function ContactForm({
  initialBranch = "General",
  initialType = "Shuttle",
}: ContactFormProps) {
  const validBranches = [
    "General",
    ...BRANCH_LOCATIONS.map((b) => b.previewLabel),
  ];
  const resolvedBranch = validBranches.includes(initialBranch)
    ? initialBranch
    : "General";

  const [values, setValues] = useState<ContactFormValues>({
    fullName: "",
    phoneNumber: "",
    enquiryType: initialType,
    branch: resolvedBranch,
    message: "",
  });

  const [recipient, setRecipient] = useState<"main" | "purity">("main");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedText, setFormattedText] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const messageBody = formatContactEnquiryMessage(values);
    const targetNumber =
      recipient === "purity"
        ? SECONDARY_CONTACT.whatsappNumber
        : COMPANY.whatsappNumber;
    const whatsappUrl = buildWhatsAppUrl(messageBody, targetNumber);

    setTimeout(() => {
      setFormattedText(messageBody);
      setSubmittedUrl(whatsappUrl);
      setIsSubmitting(false);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }, 250);
  };

  const handleCopyMessage = async () => {
    if (!formattedText) return;
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues({
      fullName: "",
      phoneNumber: "",
      enquiryType: initialType,
      branch: resolvedBranch,
      message: "",
    });
    setErrors({});
    setSubmittedUrl(null);
    setFormattedText("");
    setCopied(false);
  };

  if (submittedUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-[#E5E7EB] bg-white p-7 sm:p-8"
      >
        <div className="flex items-center gap-2.5 text-[#011B4C]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em]">
            Prepared
          </span>
        </div>

        <h3 className="font-heading mt-4 text-2xl font-bold text-[#0A0A0A]">
          Enquiry Ready for WhatsApp
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]">
          Your details have been formatted for our WhatsApp support line (
          {recipient === "purity"
            ? `${SECONDARY_CONTACT.name}, ${SECONDARY_CONTACT.phoneDisplay}`
            : COMPANY.phoneDisplay}
          ). If WhatsApp did not open automatically, use the button below to send
          your enquiry.
        </p>

        <div className="mt-5 rounded-md border border-[#E5E7EB] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#011B4C] mb-2">
            Prepared Message
          </p>
          <pre className="whitespace-pre-wrap font-sans text-sm text-[#0A0A0A] leading-relaxed">
            {formattedText}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open in WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#011B4C]"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{copied ? "Copied" : "Copy Message"}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:text-[#011B4C]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>New Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#E5E7EB] bg-white p-7 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#0A0A0A]">
          Send an Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#0A0A0A]">
          Complete the form below to send your shuttle or parcel enquiry
          directly to HABAYA via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#0A0A0A] mb-1.5"
          >
            Full Name <span className="text-[#011B4C]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            placeholder="e.g. Amina Hassan"
            className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#011B4C]/20 ${
              errors.fullName
                ? "border-[#011B4C]"
                : "border-[#E5E7EB] focus:border-[#011B4C]"
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#011B4C]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-semibold text-[#0A0A0A] mb-1.5"
          >
            Phone Number <span className="text-[#011B4C]">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            value={values.phoneNumber}
            onChange={(e) => handleFieldChange("phoneNumber", e.target.value)}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={
              errors.phoneNumber ? "phoneNumber-error" : undefined
            }
            placeholder="e.g. 0720203435"
            className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#011B4C]/20 ${
              errors.phoneNumber
                ? "border-[#011B4C]"
                : "border-[#E5E7EB] focus:border-[#011B4C]"
            }`}
          />
          {errors.phoneNumber && (
            <p id="phoneNumber-error" className="mt-1.5 text-xs font-medium text-[#011B4C]">
              {errors.phoneNumber}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <span className="block text-sm font-semibold text-[#0A0A0A] mb-1.5">
            Enquiry Type <span className="text-[#011B4C]">*</span>
          </span>
          <div
            role="radiogroup"
            aria-label="Enquiry Type"
            className="grid grid-cols-2 gap-2.5"
          >
            {(["Shuttle", "Parcel"] as const).map((type) => {
              const selected = values.enquiryType === type;
              const Icon = type === "Shuttle" ? Users : Package;
              return (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleFieldChange("enquiryType", type)}
                  className={`flex items-center justify-center gap-2 rounded-md border px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    selected
                      ? "border-[#011B4C] bg-[#011B4C] text-white"
                      : "border-[#E5E7EB] bg-white text-[#0A0A0A] hover:border-[#011B4C]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${selected ? "text-white" : "text-[#011B4C]"}`}
                    aria-hidden="true"
                  />
                  <span>{type}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="branch"
            className="block text-sm font-semibold text-[#0A0A0A] mb-1.5"
          >
            Preferred Branch (Optional)
          </label>
          <select
            id="branch"
            name="branch"
            value={values.branch}
            onChange={(e) => handleFieldChange("branch", e.target.value)}
            className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] transition-colors focus:border-[#011B4C] focus:outline-none focus:ring-2 focus:ring-[#011B4C]/20"
          >
            <option value="General">General Enquiry</option>
            {BRANCH_LOCATIONS.map((branch) => (
              <option key={branch.id} value={branch.previewLabel}>
                {branch.previewLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-[#0A0A0A] mb-1.5"
        >
          Message <span className="text-[#011B4C]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Share your travel or parcel enquiry details..."
          className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#011B4C]/20 ${
            errors.message
              ? "border-[#011B4C]"
              : "border-[#E5E7EB] focus:border-[#011B4C]"
          }`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-[#011B4C]">
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="recipient"
          className="block text-sm font-semibold text-[#0A0A0A] mb-1.5"
        >
          Send WhatsApp Enquiry To
        </label>
        <select
          id="recipient"
          name="recipient"
          value={recipient}
          onChange={(e) =>
            setRecipient(e.target.value === "purity" ? "purity" : "main")
          }
          className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] transition-colors focus:border-[#011B4C] focus:outline-none focus:ring-2 focus:ring-[#011B4C]/20"
        >
          <option value="main">
            HABAYA Main Desk ({COMPANY.phoneDisplay})
          </option>
          <option value="purity">
            {SECONDARY_CONTACT.name} ({SECONDARY_CONTACT.phoneDisplay})
          </option>
        </select>
      </div>

      <div className="pt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#0A0A0A]">
          Submitting opens WhatsApp with your message prefilled for{" "}
          {recipient === "purity"
            ? `${SECONDARY_CONTACT.name} (${SECONDARY_CONTACT.phoneDisplay})`
            : COMPANY.phoneDisplay}
          .
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#02296E] disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing WhatsApp...</span>
            </>
          ) : (
            <>
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
