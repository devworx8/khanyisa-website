"use client";

export interface PersonalInfoData {
  fullName: string;
  idNumber: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  altPhone: string;
  email: string;
  homeAddress: string;
  area: string;
}

interface StepPersonalInfoProps {
  formData: PersonalInfoData;
  onChange: (field: keyof PersonalInfoData, value: string) => void;
  errors: Partial<Record<keyof PersonalInfoData, string>>;
}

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

export default function StepPersonalInfo({
  formData,
  onChange,
  errors,
}: StepPersonalInfoProps) {
  const handle = (field: keyof PersonalInfoData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => onChange(field, e.target.value);

  return (
    <fieldset className="space-y-5">
      <legend className="text-xl font-heading font-bold text-neutral-900 mb-4">
        Personal Information
      </legend>

      {/* Full Name */}
      <div>
        <label htmlFor="reg-fullName" className={labelClass}>
          Full Name <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="reg-fullName"
          value={formData.fullName}
          onChange={handle("fullName")}
          required
          aria-required="true"
          aria-describedby={errors.fullName ? "err-fullName" : undefined}
          aria-invalid={!!errors.fullName}
          className={inputClass}
          placeholder="e.g. Thando Mokoena"
        />
        <FieldError id="err-fullName" message={errors.fullName} />
      </div>

      {/* ID Number */}
      <div>
        <label htmlFor="reg-idNumber" className={labelClass}>
          SA ID Number <span className="text-neutral-400 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          id="reg-idNumber"
          value={formData.idNumber}
          onChange={handle("idNumber")}
          maxLength={13}
          inputMode="numeric"
          pattern="\d{13}"
          aria-describedby={errors.idNumber ? "err-idNumber" : "hint-idNumber"}
          aria-invalid={!!errors.idNumber}
          className={inputClass}
          placeholder="13-digit ID number"
        />
        <p id="hint-idNumber" className="mt-1 text-xs text-neutral-500">
          If available — must be exactly 13 digits
        </p>
        <FieldError id="err-idNumber" message={errors.idNumber} />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Date of Birth */}
        <div>
          <label htmlFor="reg-dob" className={labelClass}>
            Date of Birth <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="date"
            id="reg-dob"
            value={formData.dateOfBirth}
            onChange={handle("dateOfBirth")}
            required
            aria-required="true"
            aria-describedby={errors.dateOfBirth ? "err-dob" : undefined}
            aria-invalid={!!errors.dateOfBirth}
            className={inputClass}
          />
          <FieldError id="err-dob" message={errors.dateOfBirth} />
        </div>

        {/* Gender */}
        <div>
          <label htmlFor="reg-gender" className={labelClass}>
            Gender <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="reg-gender"
            value={formData.gender}
            onChange={handle("gender")}
            required
            aria-required="true"
            aria-describedby={errors.gender ? "err-gender" : undefined}
            aria-invalid={!!errors.gender}
            className={inputClass}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          <FieldError id="err-gender" message={errors.gender} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Phone */}
        <div>
          <label htmlFor="reg-phone" className={labelClass}>
            Phone Number <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="reg-phone"
            value={formData.phone}
            onChange={handle("phone")}
            required
            aria-required="true"
            aria-describedby={errors.phone ? "err-phone" : undefined}
            aria-invalid={!!errors.phone}
            className={inputClass}
            placeholder="e.g. 073 343 3411"
          />
          <FieldError id="err-phone" message={errors.phone} />
        </div>

        {/* Alt Phone */}
        <div>
          <label htmlFor="reg-altPhone" className={labelClass}>
            Alternative Phone <span className="text-neutral-400 text-xs">(optional)</span>
          </label>
          <input
            type="tel"
            id="reg-altPhone"
            value={formData.altPhone}
            onChange={handle("altPhone")}
            className={inputClass}
            placeholder="e.g. 084 849 6848"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="reg-email" className={labelClass}>
          Email Address <span className="text-neutral-400 text-xs">(optional)</span>
        </label>
        <input
          type="email"
          id="reg-email"
          value={formData.email}
          onChange={handle("email")}
          aria-describedby={errors.email ? "err-email" : undefined}
          aria-invalid={!!errors.email}
          className={inputClass}
          placeholder="your@email.com"
        />
        <FieldError id="err-email" message={errors.email} />
      </div>

      {/* Home Address */}
      <div>
        <label htmlFor="reg-address" className={labelClass}>
          Home Address <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="reg-address"
          value={formData.homeAddress}
          onChange={handle("homeAddress")}
          required
          aria-required="true"
          aria-describedby={errors.homeAddress ? "err-address" : undefined}
          aria-invalid={!!errors.homeAddress}
          rows={3}
          className={inputClass}
          placeholder="Full street address"
        />
        <FieldError id="err-address" message={errors.homeAddress} />
      </div>

      {/* Area */}
      <div>
        <label htmlFor="reg-area" className={labelClass}>
          Area / Township <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <select
          id="reg-area"
          value={formData.area}
          onChange={handle("area")}
          required
          aria-required="true"
          aria-describedby={errors.area ? "err-area" : undefined}
          aria-invalid={!!errors.area}
          className={inputClass}
        >
          <option value="">Select area</option>
          <option value="Nellmapius">Nellmapius</option>
          <option value="Mamelodi">Mamelodi</option>
          <option value="Other">Other</option>
        </select>
        <FieldError id="err-area" message={errors.area} />
      </div>
    </fieldset>
  );
}
