import { Metadata } from "next";
import Image from "next/image";
import {
  Shield,
  Truck,
  Accessibility,
  UtensilsCrossed,
  SprayCan,
  Shovel,
  Monitor,
  MessageCircle,
  Mail,
  Phone,
  Heart,
  Package,
} from "lucide-react";
import { NEEDS, ORG, CONTACTS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Khanyisa Disability Center with donations of funds, mobility aids, food, cleaning supplies, and more. Every contribution changes lives.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  fence: Shield,
  truck: Truck,
  accessibility: Accessibility,
  utensils: UtensilsCrossed,
  "spray-can": SprayCan,
  shovel: Shovel,
  monitor: Monitor,
};

const IN_KIND_ITEMS = [
  "Wheelchairs (new or refurbished)",
  "Crutches and walking sticks",
  "Non-perishable food items",
  "Cleaning supplies (Sunlight soap, cloths, gloves)",
  "Blankets and warm clothing",
  "Stationery and office supplies",
  "Computers or laptops (working condition)",
  "Garden tools (spades, rakes, wheelbarrows)",
];

export default function DonatePage() {
  const chairperson = CONTACTS[0];

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32">
        <Image
          src="/images/volunteer-carrying-member.jpg"
          alt="Khanyisa volunteer helping a community member"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-neutral-900/70" aria-hidden="true" />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Your Generosity Changes Lives
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Every donation — no matter how small — helps us provide essential care,
            mobility aids, and dignity to persons living with disabilities in our community.
          </p>
        </div>
      </section>

      {/* What We Need */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="What We Need Most"
            subtitle="These are our current priority needs. Your support in any of these areas makes a real difference."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {NEEDS.map((need, idx) => {
              const Icon = ICON_MAP[need.icon] || Heart;
              return (
                <ScrollReveal key={need.label} delay={idx * 80}>
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 hover:shadow-md transition h-full">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                      <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-bold text-neutral-900 mb-2">
                      {need.label}
                    </h3>
                    <p className="text-sm text-neutral-600">{need.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Donate */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeading
            title="How to Donate"
            subtitle="We accept monetary and in-kind donations. Contact us to arrange."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {/* Monetary */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 h-full">
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" aria-hidden="true" />
                  Monetary Donations
                </h3>
                <p className="text-neutral-600 mb-4">
                  Contact us directly for our banking details. We will provide an
                  official receipt for your records.
                </p>
                <div className="space-y-3">
                  <a
                    href={`tel:${chairperson.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-neutral-700 hover:text-primary transition min-h-[44px]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {chairperson.phone}
                  </a>
                  <a
                    href={`mailto:${chairperson.email}`}
                    className="flex items-center gap-2 text-neutral-700 hover:text-primary transition min-h-[44px]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    {chairperson.email}
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* In-kind */}
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 h-full">
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-secondary" aria-hidden="true" />
                  In-Kind Donations
                </h3>
                <p className="text-neutral-600 mb-4">
                  We gratefully accept the following items:
                </p>
                <ul className="space-y-2">
                  {IN_KIND_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                      <span className="text-primary mt-1" aria-hidden="true">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* WhatsApp CTA */}
          <ScrollReveal delay={200}>
            <div className="mt-8 text-center">
              <Button
                href="https://wa.me/27733433411?text=Hi%2C%20I%20would%20like%20to%20make%20a%20donation%20to%20Khanyisa%20Disability%20Center"
                external
                variant="primary"
                size="lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
                WhatsApp Us About Donating
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Transparency */}
      <section className="py-12 bg-neutral-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal>
            <div className="bg-white border border-neutral-200 rounded-xl p-6 md:p-8 text-center">
              <Shield className="w-10 h-10 text-primary mx-auto mb-4" aria-hidden="true" />
              <h2 className="text-xl font-heading font-bold text-neutral-900 mb-3">
                Transparency &amp; Accountability
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Khanyisa Disability Center is a registered NPO (No. {ORG.npoNumber}).
                SARS PBO number available on request. We maintain transparent records
                and welcome requests for donor reports and impact summaries.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-white/90 max-w-lg mx-auto mb-8">
            Reach out today. Together, we can ensure that every person with a
            disability in our community receives the care and dignity they deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="https://wa.me/27733433411"
              external
              variant="secondary"
              size="lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              WhatsApp
            </Button>
            <Button
              href={`mailto:${chairperson.email}?subject=${encodeURIComponent("Donation Inquiry — Khanyisa Disability Center")}`}
              external
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
