"use client";

import { Upload } from "lucide-react";
import { useRef } from "react";

export interface ServicesConsentData {
  servicesRequested: string[];
  heardAbout: string;
  caregiverName: string;
  caregiverPhone: string;
  consent: boolean;
  photo: File | null;
}

interface StepServicesConsentProps {
  formData: ServicesConsentData;
  onChange: (field: keyof ServicesConsentData, value: string | string[] | boolean | File | null) => void;
  errors: Partial<Record<keyof ServicesConsentData, string>>;
}

const SERVICES = [
  "Home-Based Care",
  "Cleaning Assistance",
  "Laundry Assistance",
  "Clinic Accompaniment",
  "Skills Training",
  "Community Activities",
  "Food Parcels",
  "Other",
] as const;

const HEARD_OPTIONS = [
  "Community member",
  "Volunteer",
  "Clinic",
  "Social worker",
  "Word of mouth",
  "Other",
] as const;

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition min-h-[44px]";
const labelClass = "block text-sm font-medium text-neutral-700 mb-1";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function StepServicesConsent({
  formData,
  onChange,
  errors,
}: StepServicesConsentProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleService = (service: string) => {
    const current = formData.servicesRequested;
    const updated = current.includes(service)
      ? current.filter((s) => s !== service)
      : [...current, service];
    onChange("servicesRequested", updated);
  };

  const handle = (field: keyof ServicesConsentData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => onChange(field, e.target.value);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange("photo", file);
  };

  return (
    <fieldset className="space-y-5">
      <legend className="text-xl font-heading font-bold text-neutral-900 mb-4">
        Services &amp; Consent
      </legend>

      {/* Services Requested */}
      <fieldset
        aria-describedby={errors.servicesRequested ? "err-services" : undefined}
        aria-invalid={!!errors.servicesRequested}
      >
        <legend className={labelClass}>
          Services Requested{" "}
          <span className="text-red-500" aria-hidden="true">*</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
          {SERVICES.map((service) => (
            <label
              key={service}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer min-h-[44px]"
            >
              <input
                type="checkbox"
                name="servicesRequested"
                value={service}
                checked={formData.servicesRequested.includes(service)}
                onChange={() => toggleService(service)}
                className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-neutral-700">{service}</span>
            </label>
          ))}
        </div>
        <FieldError id="err-services" message={errors.servicesRequested} />
      </fieldset>

      {/* How did you hear */}
      <div>
        <label htmlFor="reg-heardAbout" className={labelClass}>
          How did you hear about Khanyisa?{" "}
          <span className="text-neutral-400 text-xs">(optional)</span>
        </label>
        <select
          id="reg-heardAbout"
          value={formData.heardAbout}
          onChange={handle("heardAbout")}
          className={inputClass}
        >
          <option value="">Select an option</option>
          {HEARD_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Caregiver */}
      <div className="border-t border-neutral-200 pt-5">
        <h3 className="text-lg font-heading font-semibold text-neutral-900 mb-4">
          Caregiver / Guardian <span className="text-neutral-400 text-xs">(optional)</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="reg-caregiverName" className={labelClass}>
              Name
            </label>
            <input
              type="text"
              id="reg-caregiverName"
              value={formData.caregiverName}
              onChange={handle("caregiverName")}
              className={inputClass}
              placeholder="Caregiver's full name"
            />
          </div>
          <div>
            <label htmlFor="reg-caregiverPhone" className={labelClass}>
              Phone
            </label>
            <input
              type="tel"
              id="reg-caregiverPhone"
              value={formData.caregiverPhone}
              onChange={handle("caregiverPhone")}
              className={inputClass}
              placeholder="e.g. 073 000 0000"
            />
          </div>
        </div>
      </div>

      {/* Photo Upload */}
      <div>
        <label htmlFor="reg-photo" className={labelClass}>
          Photo <span className="text-neutral-400 text-xs">(optional — for identification)</span>
        </label>
        <div
          className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-primary/50 transition cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click(); }}
          role="button"
          tabIndex={0}
          aria-label="Upload photo"
        >
          <Upload className="w-8 h-8 text-neutral-400 mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm text-neutral-600">
            {formData.photo ? formData.photo.name : "Click to upload a photo"}
          </p>
          <p className="text-xs text-neutral-400 mt-1">JPG or PNG, max 5MB</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          id="reg-photo"
          accept="image/jpeg,image/png"
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      {/* Consent */}
      <div
        className={`border rounded-lg p-4 ${errors.consent ? "border-red-300 bg-red-50" : "border-neutral-200 bg-neutral-50"}`}
      >
        <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
          <input
            type="checkbox"
            checked={formData.consent}
            onChange={(e) => onChange("consent", e.target.checked)}
            required
            aria-required="true"
            aria-describedby={errors.consent ? "err-consent" : undefined}
            aria-invalid={!!errors.consent}
            className="w-5 h-5 mt-0.5 rounded border-neutral-300 text-primary focus:ring-primary flex-shrink-0"
          />
          <span className="text-sm text-neutral-700 leading-relaxed">
            I consent to Khanyisa Disability Center collecting this information to provide care
            and support services. My information will be kept confidential and used only for
            service delivery purposes.{" "}
            <span className="text-red-500" aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError id="err-consent" message={errors.consent} />
      </div>
    </fieldset>
  );
}
