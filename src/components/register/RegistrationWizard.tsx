"use client";

import { useState, useCallback } from "react";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import ProgressIndicator from "./ProgressIndicator";
import StepPersonalInfo, { type PersonalInfoData } from "./StepPersonalInfo";
import StepDisabilityInfo, { type DisabilityInfoData } from "./StepDisabilityInfo";
import StepServicesConsent, { type ServicesConsentData } from "./StepServicesConsent";
import RegistrationConfirmation from "./RegistrationConfirmation";
import Button from "@/components/ui/Button";

type Step = 1 | 2 | 3;

interface FormState {
  personal: PersonalInfoData;
  disability: DisabilityInfoData;
  services: ServicesConsentData;
}

const initialState: FormState = {
  personal: {
    fullName: "", idNumber: "", dateOfBirth: "", gender: "",
    phone: "", altPhone: "", email: "", homeAddress: "", area: "",
  },
  disability: {
    disabilityTypes: [], disabilityDescription: "", mobilityAids: [],
    hasMobilityAid: "", sassaGrant: "", medicalAid: "",
    emergencyName: "", emergencyPhone: "", emergencyRelationship: "",
  },
  services: {
    servicesRequested: [], heardAbout: "", caregiverName: "",
    caregiverPhone: "", consent: false, photo: null,
  },
};

// --- Validation ---
const PHONE_PATTERN = /^[\d\s+()-]{7,15}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep1(data: PersonalInfoData): Record<string, string> {
  const err: Record<string, string> = {};
  if (!data.fullName.trim()) err.fullName = "Full name is required";
  if (data.idNumber && !/^\d{13}$/.test(data.idNumber))
    err.idNumber = "ID number must be exactly 13 digits";
  if (!data.dateOfBirth) err.dateOfBirth = "Date of birth is required";
  if (!data.gender) err.gender = "Please select a gender";
  if (!data.phone.trim()) err.phone = "Phone number is required";
  else if (!PHONE_PATTERN.test(data.phone)) err.phone = "Invalid phone number";
  if (data.email && !EMAIL_PATTERN.test(data.email))
    err.email = "Invalid email address";
  if (!data.homeAddress.trim()) err.homeAddress = "Home address is required";
  if (!data.area) err.area = "Please select an area";
  return err;
}

function validateStep2(data: DisabilityInfoData): Record<string, string> {
  const err: Record<string, string> = {};
  if (data.disabilityTypes.length === 0)
    err.disabilityTypes = "Please select at least one disability type";
  if (!data.emergencyName.trim()) err.emergencyName = "Emergency contact name is required";
  if (!data.emergencyPhone.trim()) err.emergencyPhone = "Emergency contact phone is required";
  else if (!PHONE_PATTERN.test(data.emergencyPhone))
    err.emergencyPhone = "Invalid phone number";
  if (!data.emergencyRelationship.trim())
    err.emergencyRelationship = "Relationship is required";
  return err;
}

function validateStep3(data: ServicesConsentData): Record<string, string> {
  const err: Record<string, string> = {};
  if (data.servicesRequested.length === 0)
    err.servicesRequested = "Please select at least one service";
  if (!data.consent) err.consent = "You must consent to continue";
  return err;
}

function generateRefNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KDC-2026-${num}`;
}

function buildEmailBody(form: FormState, ref: string): string {
  const lines = [
    `NEW MEMBER REGISTRATION — ${ref}`,
    "",
    "=== PERSONAL INFORMATION ===",
    `Name: ${form.personal.fullName}`,
    `ID Number: ${form.personal.idNumber || "Not provided"}`,
    `Date of Birth: ${form.personal.dateOfBirth}`,
    `Gender: ${form.personal.gender}`,
    `Phone: ${form.personal.phone}`,
    `Alt Phone: ${form.personal.altPhone || "N/A"}`,
    `Email: ${form.personal.email || "N/A"}`,
    `Address: ${form.personal.homeAddress}`,
    `Area: ${form.personal.area}`,
    "",
    "=== DISABILITY & CARE ===",
    `Disability Types: ${form.disability.disabilityTypes.join(", ")}`,
    `Description: ${form.disability.disabilityDescription || "N/A"}`,
    `Mobility Aids Needed: ${form.disability.mobilityAids.join(", ") || "N/A"}`,
    `Has Mobility Aid: ${form.disability.hasMobilityAid || "N/A"}`,
    `SASSA Grant: ${form.disability.sassaGrant || "N/A"}`,
    `Medical Aid/Hospital: ${form.disability.medicalAid || "N/A"}`,
    `Emergency Contact: ${form.disability.emergencyName} (${form.disability.emergencyRelationship}) — ${form.disability.emergencyPhone}`,
    "",
    "=== SERVICES & CONSENT ===",
    `Services Requested: ${form.services.servicesRequested.join(", ")}`,
    `Heard About Khanyisa: ${form.services.heardAbout || "N/A"}`,
    `Caregiver: ${form.services.caregiverName || "N/A"} ${form.services.caregiverPhone || ""}`,
    `Consent Given: Yes`,
  ];
  return lines.join("\n");
}

function saveToLocalStorage(form: FormState, ref: string) {
  const stored = JSON.parse(localStorage.getItem("kdc-registrations") || "[]");
  stored.push({
    referenceNumber: ref,
    submittedAt: new Date().toISOString(),
    personal: form.personal,
    disability: { ...form.disability },
    services: { ...form.services, photo: form.services.photo?.name || null },
  });
  localStorage.setItem("kdc-registrations", JSON.stringify(stored));
}

export default function RegistrationWizard() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  const updatePersonal = useCallback(
    (field: keyof PersonalInfoData, value: string) =>
      setForm((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } })),
    [],
  );

  const updateDisability = useCallback(
    (field: keyof DisabilityInfoData, value: string | string[]) =>
      setForm((prev) => ({ ...prev, disability: { ...prev.disability, [field]: value } })),
    [],
  );

  const updateServices = useCallback(
    (field: keyof ServicesConsentData, value: string | string[] | boolean | File | null) =>
      setForm((prev) => ({ ...prev, services: { ...prev.services, [field]: value } })),
    [],
  );

  const validateCurrentStep = (): boolean => {
    let stepErrors: Record<string, string> = {};
    if (step === 1) stepErrors = validateStep1(form.personal);
    if (step === 2) stepErrors = validateStep2(form.disability);
    if (step === 3) stepErrors = validateStep3(form.services);
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(s + 1, 3) as Step);
    setErrors({});
  };

  const goPrev = () => {
    setStep((s) => Math.max(s - 1, 1) as Step);
    setErrors({});
  };

  const handleSubmit = () => {
    if (!validateCurrentStep()) return;

    const ref = generateRefNumber();
    setRefNumber(ref);

    // Option A: mailto
    const body = buildEmailBody(form, ref);
    const subject = `New Member Registration — ${ref}`;
    const mailtoUrl = `mailto:Prettydhlomo@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_blank");

    // Option B: localStorage backup
    try { saveToLocalStorage(form, ref); } catch { /* storage full or unavailable */ }

    setSubmitted(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmailSummary = () => {
    const body = buildEmailBody(form, refNumber);
    const subject = `My Khanyisa Registration — ${refNumber}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (submitted) {
    return (
      <RegistrationConfirmation
        referenceNumber={refNumber}
        fullName={form.personal.fullName}
        phone={form.personal.phone}
        servicesRequested={form.services.servicesRequested}
        onPrint={handlePrint}
        onEmail={handleEmailSummary}
      />
    );
  }

  return (
    <div>
      <ProgressIndicator currentStep={step} className="mb-8" />

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 md:p-8">
        {step === 1 && (
          <StepPersonalInfo formData={form.personal} onChange={updatePersonal} errors={errors} />
        )}
        {step === 2 && (
          <StepDisabilityInfo formData={form.disability} onChange={updateDisability} errors={errors} />
        )}
        {step === 3 && (
          <StepServicesConsent formData={form.services} onChange={updateServices} errors={errors} />
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-neutral-100">
          {step > 1 ? (
            <Button variant="ghost" size="md" onClick={goPrev} type="button">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Previous
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button variant="primary" size="md" onClick={goNext} type="button">
              Next Step
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" size="lg" onClick={handleSubmit} type="button">
              <Send className="w-4 h-4 mr-2" aria-hidden="true" />
              Submit Registration
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
