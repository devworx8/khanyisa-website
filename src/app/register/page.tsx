import { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import RegistrationWizard from "@/components/register/RegistrationWizard";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Register as a member of Khanyisa Disability Center to access free home-based care, skills training, and community support programs in Nellmapius and Mamelodi, Pretoria.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Join the Khanyisa Family
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Register as a member to access our home-based care, skills training,
            and community support programs. All services are free.
          </p>
        </div>
      </section>

      {/* Wizard */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal>
            <RegistrationWizard />
          </ScrollReveal>
        </div>
      </section>

      {/* POPIA Notice */}
      <section className="bg-neutral-50 py-10">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal>
            <div className="flex items-start gap-4 bg-white rounded-xl p-6 border border-neutral-200">
              <ShieldCheck className="w-8 h-8 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-heading font-bold text-neutral-900 mb-2">
                  Your Privacy Matters
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  In accordance with the Protection of Personal Information Act (POPIA),
                  Khanyisa Disability Center collects your information solely to provide
                  care and support services. Your data is stored securely and will never
                  be shared with third parties without your explicit consent. You may
                  request access to, correction, or deletion of your personal information
                  at any time by contacting us.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
