import { Metadata } from "next";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
} from "lucide-react";
import { CONTACTS, ADDRESSES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Khanyisa Disability Center. Reach our team by phone, email, or WhatsApp. Visit us in Nellmapius Ext 22, Pretoria.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            We would love to hear from you. Whether you need our services, want to
            volunteer, or have a question — reach out anytime.
          </p>
        </div>
      </section>

      {/* Team Contacts */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Team"
            subtitle="Reach any of our team members directly"
          />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CONTACTS.map((contact, idx) => (
              <ScrollReveal key={contact.name} delay={idx * 100}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 text-center h-full flex flex-col">
                  {/* Avatar placeholder */}
                  <div
                    className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
                    aria-hidden="true"
                  >
                    <span className="text-xl font-bold text-primary">
                      {contact.name.charAt(0)}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-neutral-900 text-lg">
                    {contact.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-4">
                    {contact.role}
                  </p>

                  <div className="space-y-3 flex-1">
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="flex items-center justify-center gap-2 text-sm text-neutral-700 hover:text-primary transition min-h-[44px]"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      {contact.phone}
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center justify-center gap-2 text-sm text-neutral-700 hover:text-primary transition min-h-[44px] break-all"
                    >
                      <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      {contact.email}
                    </a>
                  </div>

                  <a
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-[#20BD5A] transition min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Addresses */}
      <section className="py-12 bg-neutral-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeading title="Our Locations" />
          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-bold text-neutral-900 mb-1">
                      Registered Address
                    </h3>
                    <p className="text-neutral-600 text-sm">{ADDRESSES.registered}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-secondary mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-bold text-neutral-900 mb-1">
                      Clubhouse
                    </h3>
                    <p className="text-neutral-600 text-sm">{ADDRESSES.clubhouse}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeading title="Find Us" subtitle="Nellmapius Ext 22, Heatherly, Pretoria" />
          <ScrollReveal>
            <div className="rounded-xl overflow-hidden shadow-sm border border-neutral-100">
              <iframe
                title="Khanyisa Disability Center location — Nellmapius Ext 22, Heatherly, Pretoria"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.5!2d28.35!3d-25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNellmapius+Ext+22%2C+Heatherly%2C+Pretoria!5e0!3m2!1sen!2sza!4v1"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-warm-bg">
        <div className="container mx-auto px-4 max-w-2xl">
          <SectionHeading
            title="Send Us a Message"
            subtitle="Fill out the form below and we will get back to you"
          />
          <ScrollReveal>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-neutral-100">
              <ContactForm
                recipientEmail="Prettydhlomo@yahoo.com"
                subject="Website Inquiry — Khanyisa Disability Center"
                showSubject
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Operating Hours + WhatsApp CTA */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-2 text-neutral-600 mb-6">
              <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
              <p className="font-medium">
                Monday – Friday (contact for availability)
              </p>
            </div>

            <Button
              href="https://wa.me/27733433411?text=Hi%2C%20I%20would%20like%20to%20get%20in%20touch%20with%20Khanyisa%20Disability%20Center"
              external
              variant="primary"
              size="lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Chat on WhatsApp
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
