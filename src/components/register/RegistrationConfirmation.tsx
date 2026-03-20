"use client";

import { CheckCircle, MessageCircle, Printer, Mail } from "lucide-react";
import Button from "@/components/ui/Button";

interface RegistrationConfirmationProps {
  referenceNumber: string;
  fullName: string;
  phone: string;
  servicesRequested: string[];
  onPrint: () => void;
  onEmail: () => void;
}

export default function RegistrationConfirmation({
  referenceNumber,
  fullName,
  phone,
  servicesRequested,
  onPrint,
  onEmail,
}: RegistrationConfirmationProps) {
  return (
    <div className="text-center py-8" role="status" aria-live="polite">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
        <CheckCircle className="w-10 h-10 text-primary" aria-hidden="true" />
      </div>

      <h2 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900 mb-3">
        Registration Submitted!
      </h2>

      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 max-w-md mx-auto mb-6">
        <p className="text-sm text-neutral-600 mb-1">Your Reference Number</p>
        <p className="text-2xl font-bold text-primary font-mono tracking-wider">
          {referenceNumber}
        </p>
      </div>

      <p className="text-neutral-600 max-w-lg mx-auto mb-2">
        Thank you, <strong>{fullName}</strong>! Your registration has been received.
      </p>
      <p className="text-neutral-600 max-w-lg mx-auto mb-8">
        A Khanyisa team member will contact you within{" "}
        <strong>7 working days</strong> to schedule your first visit.
      </p>

      {/* Summary */}
      <div className="bg-neutral-50 rounded-xl p-6 max-w-md mx-auto mb-8 text-left">
        <h3 className="font-semibold text-neutral-900 mb-3">Registration Summary</h3>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-600">Name:</dt>
            <dd className="font-medium text-neutral-900">{fullName}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-600">Phone:</dt>
            <dd className="font-medium text-neutral-900">{phone}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-600">Reference:</dt>
            <dd className="font-medium text-primary">{referenceNumber}</dd>
          </div>
          <div>
            <dt className="text-neutral-600 mb-1">Services Requested:</dt>
            <dd className="font-medium text-neutral-900">
              {servicesRequested.join(", ")}
            </dd>
          </div>
        </dl>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
        <Button
          href="https://wa.me/27733433411?text=Hi%2C%20I%20just%20registered%20online.%20My%20reference%20number%20is%20"
          external
          variant="primary"
          size="md"
        >
          <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
          WhatsApp Us
        </Button>

        <Button variant="outline" size="md" onClick={onPrint}>
          <Printer className="w-5 h-5 mr-2" aria-hidden="true" />
          Print Summary
        </Button>

        <Button variant="outline" size="md" onClick={onEmail}>
          <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
          Email Summary
        </Button>
      </div>

      <p className="text-sm text-neutral-500">
        Please save your reference number. You can also reach us at{" "}
        <a href="tel:+27733433411" className="text-primary underline">
          073 343 3411
        </a>
      </p>
    </div>
  );
}
