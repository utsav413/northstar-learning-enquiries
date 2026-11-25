import { describe, expect, it } from "vitest";

import { validateEnquiry, type EnquiryValues } from "@/lib/enquiry";

const valid: EnquiryValues = {
  fullName: "Ananya Rao",
  phone: "+91 98765 43210",
  email: "ananya@example.com",
  course: "IELTS Preparation",
  destination: "Canada",
  message: "",
};

describe("enquiry form validation", () => {
  it("accepts a complete enquiry, with the message left empty", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("requires name, phone, email, course and destination", () => {
    const errors = validateEnquiry({
      fullName: "",
      phone: "",
      email: "",
      course: "",
      destination: "",
      message: "",
    });
    expect(Object.keys(errors).sort()).toEqual([
      "course",
      "destination",
      "email",
      "fullName",
      "phone",
    ]);
  });

  it("rejects phone numbers that are not a 10-digit mobile number", () => {
    expect(validateEnquiry({ ...valid, phone: "12345" }).phone).toBeDefined();
    expect(validateEnquiry({ ...valid, phone: "1234567890" }).phone).toBeDefined();
    expect(validateEnquiry({ ...valid, phone: "9876543210" }).phone).toBeUndefined();
  });

  it("rejects a malformed email address", () => {
    expect(validateEnquiry({ ...valid, email: "ananya@example" }).email).toBeDefined();
  });

  it("rejects a course that is not offered", () => {
    expect(validateEnquiry({ ...valid, course: "GMAT" }).course).toBeDefined();
  });
});
