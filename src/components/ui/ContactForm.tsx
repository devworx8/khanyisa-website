"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Button from "./Button";

interface ContactFormProps {
  recipientEmail?: string;
  subject?: string;
  showSubject?: boolean;
}

export default function ContactForm({
  recipientEmail = "Prettydhlomo@yahoo.com",
  subject: defaultSubject = "Website Inquiry — Khanyisa Disability Center",
  showSubject = true,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: defaultSubject,
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0APhone: ${form.phone}%0D%0A%0D%0A${encodeURIComponent(form.message)}`;
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 text-center">
        <div className="text-4xl mb-4" aria-hidden="true">
          ✓
        </div>
        <h3 className="text-xl font-bold text-neutral-900 mb-2">
          Thank you for reaching out!
        </h3>
        <p className="text-neutral-600">
          Your email client should have opened with your message. If not, please
          email us directly at{" "}
          <a
            href={`mailto:${recipientEmail}`}
            className="text-primary underline"
          >
            {recipientEmail}
          </a>
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-primary underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            aria-required="true"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition min-h-[44px]"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Email
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition min-h-[44px]"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contact-phone"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Phone Number
        </label>
        <input
          type="tel"
          id="contact-phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition min-h-[44px]"
          placeholder="073 000 0000"
        />
      </div>
      {showSubject && (
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Subject
          </label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition min-h-[44px]"
          />
        </div>
      )}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          aria-required="true"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition resize-y"
          placeholder="How can we help you?"
        />
      </div>
      <Button type="submit" className="w-full md:w-auto">
        <Send className="w-4 h-4 mr-2" aria-hidden="true" />
        Send Message
      </Button>
    </form>
  );
}
