// Enquiry form rules. The form is a front-end demo: nothing is sent anywhere.

export const COURSE_OPTIONS = [
  "IELTS Preparation",
  "PTE Coaching",
  "Spoken English",
  "Study Abroad Counselling",
] as const;

export const DESTINATION_OPTIONS = [
  "United Kingdom",
  "Canada",
  "Australia",
  "United States",
  "Germany",
  "Not sure yet",
] as const;

export type EnquiryValues = {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  destination: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  fullName: "",
  phone: "",
  email: "",
  course: "",
  destination: "",
  message: "",
};

export const MESSAGE_MAX_LENGTH = 1000;

/** Indian mobile number: 10 digits starting 6-9, with an optional +91 / 91 / 0 prefix. */
export function isValidPhone(input: string): boolean {
  const digits = input.replace(/[\s\-().]/g, "");
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(digits);
}

export function isValidEmail(input: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.trim());
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!isValidPhone(values.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!(COURSE_OPTIONS as readonly string[]).includes(values.course)) {
    errors.course = "Please choose a course.";
  }
  if (!(DESTINATION_OPTIONS as readonly string[]).includes(values.destination)) {
    errors.destination = "Please choose a destination.";
  }
  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
  }

  return errors;
}

/** Lets "Learn More" links pre-select a course or destination in the enquiry form. */
export const PREFILL_EVENT = "northstar:prefill-enquiry";
export type EnquiryPrefill = { course?: string; destination?: string };

export function prefillEnquiry(detail: EnquiryPrefill) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<EnquiryPrefill>(PREFILL_EVENT, { detail }));
}
