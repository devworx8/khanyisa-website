"use client";

export interface DisabilityInfoData {
  disabilityTypes: string[];
  disabilityDescription: string;
  mobilityAids: string[];
  hasMobilityAid: string;
  sassaGrant: string;
  medicalAid: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
}

interface StepDisabilityInfoProps {
  formData: DisabilityInfoData;
  onChange: (field: keyof DisabilityInfoData, value: string | string[]) => void;
  errors: Partial<Record<keyof DisabilityInfoData, string>>;
}

const DISABILITY_TYPES = [
  "Physical",
  "Visual",
  "Hearing",
  "Intellectual",
  "Psychosocial",
  "Multiple",
  "Other",
] as const;

const MOBILITY_AIDS = [
  "Wheelchair",
  "Crutches",
  "Walking Stick",
  "Walking Frame",
  "None",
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

function CheckboxGroup({
  legend,
  required,
  options,
  selected,
  onToggle,
  errorId,
  error,
  name,
}: {
  legend: string;
  required?: boolean;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
  errorId: string;
  error?: string;
  name: string;
}) {
  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      aria-invalid={!!error}
    >
      <legend className={labelClass}>
        {legend}{" "}
        {required && <span className="text-red-500" aria-hidden="true">*</span>}
      </legend>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer min-h-[44px]"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-neutral-700">{option}</span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function RadioGroup({
  legend,
  options,
  selected,
  onChange,
  name,
}: {
  legend: string;
  options: readonly string[];
  selected: string;
  onChange: (value: string) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-3 mt-1">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer min-h-[44px]"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={selected === option}
              onChange={() => onChange(option)}
              className="w-4 h-4 border-neutral-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-neutral-700">{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function StepDisabilityInfo({
  formData,
  onChange,
  errors,
}: StepDisabilityInfoProps) {
  const toggleCheckbox = (field: "disabilityTypes" | "mobilityAids") => (value: string) => {
    const current = formData[field];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange(field, updated);
  };

  const handle = (field: keyof DisabilityInfoData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => onChange(field, e.target.value);

  return (
    <fieldset className="space-y-5">
      <legend className="text-xl font-heading font-bold text-neutral-900 mb-4">
        Disability &amp; Care Information
      </legend>

      <CheckboxGroup
        legend="Type of Disability"
        required
        options={DISABILITY_TYPES}
        selected={formData.disabilityTypes}
        onToggle={toggleCheckbox("disabilityTypes")}
        errorId="err-disabilityTypes"
        error={errors.disabilityTypes}
        name="disabilityTypes"
      />

      <div>
        <label htmlFor="reg-disabilityDesc" className={labelClass}>
          Description of Disability{" "}
          <span className="text-neutral-400 text-xs">(optional)</span>
        </label>
        <textarea
          id="reg-disabilityDesc"
          value={formData.disabilityDescription}
          onChange={handle("disabilityDescription")}
          rows={3}
          className={inputClass}
          placeholder="Please describe your disability and any specific needs"
        />
      </div>

      <CheckboxGroup
        legend="Mobility Aid Required"
        options={MOBILITY_AIDS}
        selected={formData.mobilityAids}
        onToggle={toggleCheckbox("mobilityAids")}
        errorId="err-mobilityAids"
        name="mobilityAids"
      />

      <RadioGroup
        legend="Do you currently have a mobility aid?"
        options={["Yes", "No", "Need replacement"]}
        selected={formData.hasMobilityAid}
        onChange={(v) => onChange("hasMobilityAid", v)}
        name="hasMobilityAid"
      />

      <RadioGroup
        legend="SASSA Disability Grant Recipient?"
        options={["Yes", "No", "Applied", "Not sure"]}
        selected={formData.sassaGrant}
        onChange={(v) => onChange("sassaGrant", v)}
        name="sassaGrant"
      />

      <div>
        <label htmlFor="reg-medicalAid" className={labelClass}>
          Medical Aid / Hospital{" "}
          <span className="text-neutral-400 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          id="reg-medicalAid"
          value={formData.medicalAid}
          onChange={handle("medicalAid")}
          className={inputClass}
          placeholder="e.g. Mamelodi Hospital"
        />
      </div>

      <div className="border-t border-neutral-200 pt-5">
        <h3 className="text-lg font-heading font-semibold text-neutral-900 mb-4">
          Emergency Contact
        </h3>
        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <label htmlFor="reg-emergName" className={labelClass}>
              Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="reg-emergName"
              value={formData.emergencyName}
              onChange={handle("emergencyName")}
              required
              aria-required="true"
              aria-describedby={errors.emergencyName ? "err-emergName" : undefined}
              aria-invalid={!!errors.emergencyName}
              className={inputClass}
              placeholder="Contact person"
            />
            <FieldError id="err-emergName" message={errors.emergencyName} />
          </div>
          <div>
            <label htmlFor="reg-emergPhone" className={labelClass}>
              Phone <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="tel"
              id="reg-emergPhone"
              value={formData.emergencyPhone}
              onChange={handle("emergencyPhone")}
              required
              aria-required="true"
              aria-describedby={errors.emergencyPhone ? "err-emergPhone" : undefined}
              aria-invalid={!!errors.emergencyPhone}
              className={inputClass}
              placeholder="e.g. 073 000 0000"
            />
            <FieldError id="err-emergPhone" message={errors.emergencyPhone} />
          </div>
          <div>
            <label htmlFor="reg-emergRelation" className={labelClass}>
              Relationship <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="reg-emergRelation"
              value={formData.emergencyRelationship}
              onChange={handle("emergencyRelationship")}
              required
              aria-required="true"
              aria-describedby={errors.emergencyRelationship ? "err-emergRel" : undefined}
              aria-invalid={!!errors.emergencyRelationship}
              className={inputClass}
              placeholder="e.g. Sibling, Parent"
            />
            <FieldError id="err-emergRel" message={errors.emergencyRelationship} />
          </div>
        </div>
      </div>
    </fieldset>
  );
}
