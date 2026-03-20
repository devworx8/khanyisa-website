"use client";

import { useState, FormEvent } from "react";
import Button from "@/components/ui/Button";

interface VolunteerFormProps {
  email: string;
}

export default function VolunteerForm({ email }: VolunteerFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent("Volunteer Interest — Khanyisa Disability Center");
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_self");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center" role="status">
        <p className="text-green-800 font-heading font-bold text-xl mb-2">
          Thank You!
        </p>
        <p className="text-green-700">
          Your email client should have opened with your details. If not, email us
          directly at <a href={`mailto:${email}`} className="underline font-semibold">{email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-md p-6 md:p-8 space-y-5"
      aria-label="Volunteer interest form"
    >
      <h3 className="text-xl font-heading font-bold text-neutral-900">
        Express Your Interest
      </h3>
      {(
        [
          { id: "name", label: "Full Name", type: "text", required: true },
          { id: "phone", label: "Phone Number", type: "tel", required: true },
          { id: "email", label: "Email Address", type: "email", required: true },
        ] as const
      ).map((field) => (
        <div key={field.id}>
          <label htmlFor={`vol-${field.id}`} className="block text-sm font-semibold text-neutral-700 mb-1">
            {field.label}
          </label>
          <input
            id={`vol-${field.id}`}
            type={field.type}
            required={field.required}
            value={form[field.id]}
            onChange={(e) => setForm((prev) => ({ ...prev, [field.id]: e.target.value }))}
            className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
          />
        </div>
      ))}
      <div>
        <label htmlFor="vol-message" className="block text-sm font-semibold text-neutral-700 mb-1">
          Message <span className="text-neutral-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="vol-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition resize-y"
        />
      </div>
      <Button type="submit" className="w-full">
        Submit Interest
      </Button>
    </form>
  );
}
