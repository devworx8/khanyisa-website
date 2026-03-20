import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Shield } from "lucide-react";
import { ORG, ADDRESSES, CONTACTS, MISSION, VISION } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            About {ORG.name}
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Operating since {ORG.founded} in Nellmapius, Pretoria — {ORG.tagline}
          </p>
        </div>
      </section>

      {/* History / Background */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="history-heading">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our History"
              subtitle="From community initiative to registered NPO"
            />
            <div className="prose prose-lg max-w-none text-neutral-700 space-y-4">
              <p>
                Khanyisa Disability Center was founded by a group of dedicated volunteers
                in Nellmapius Ext 22, Heatherly, Pretoria. What began as a grassroots
                community initiative to support persons with disabilities has grown into a
                registered Non-Profit Organisation (NPO {ORG.npoNumber}).
              </p>
              <p>
                Since {ORG.founded}, we have served over {ORG.membersServed} persons with
                disabilities and assisted more than {ORG.householdsAssisted} households
                through home-based care, mobility aid distribution, food security programs,
                and community outreach.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Mission & Vision */}
      <ScrollReveal>
        <section className="bg-primary py-16 px-4" aria-labelledby="mission-heading">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
            <blockquote className="border-l-4 border-secondary pl-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">
                Our Mission
              </h2>
              <p className="text-xl md:text-2xl font-heading text-white italic leading-relaxed">
                &ldquo;{MISSION}&rdquo;
              </p>
            </blockquote>
            <blockquote className="border-l-4 border-secondary pl-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">
                Our Vision
              </h2>
              <p className="text-xl md:text-2xl font-heading text-white italic leading-relaxed">
                &ldquo;{VISION}&rdquo;
              </p>
            </blockquote>
          </div>
        </section>
      </ScrollReveal>

      {/* Leadership */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="leadership-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading
              title="Our Leadership"
              subtitle="The people behind Khanyisa"
            />
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-12">
              <Image
                src="/images/stakeholder-meeting.jpg"
                alt="Khanyisa leadership team at a stakeholder meeting"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {CONTACTS.map((contact) => (
                <article
                  key={contact.name}
                  className="bg-white rounded-xl shadow-md p-6 text-center"
                >
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-1">
                    {contact.name}
                  </h3>
                  <p className="text-primary font-semibold mb-3">{contact.role}</p>
                  <p className="text-neutral-600 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {contact.phone}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* NPO Registration */}
      <ScrollReveal>
        <section className="bg-warm-bg py-12 px-4" aria-labelledby="registration-heading">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
            <h2 id="registration-heading" className="text-2xl font-heading font-bold text-neutral-900 mb-3">
              Transparency &amp; Registration
            </h2>
            <p className="text-neutral-700 mb-2">
              <strong>NPO Registration Number:</strong> {ORG.npoNumber}
            </p>
            <p className="text-neutral-600">
              SARS Public Benefit Organisation (PBO) status available on request.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Location */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="location-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading title="Find Us" subtitle="Our locations in Nellmapius" />
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-heading font-bold text-neutral-900 mb-1">Registered Address</h3>
                  <p className="text-neutral-600">{ADDRESSES.registered}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-heading font-bold text-neutral-900 mb-1">Clubhouse</h3>
                  <p className="text-neutral-600">{ADDRESSES.clubhouse}</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                title="Khanyisa Disability Center location — Nellmapius Ext 22, Pretoria"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14364.0!2d28.35!3d-25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNellmapius+Ext+22%2C+Pretoria!5e0!3m2!1sen!2sza"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* The Dream */}
      <ScrollReveal>
        <section className="bg-primary-dark py-16 px-4" aria-labelledby="dream-heading">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="dream-heading" className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              The Dream
            </h2>
            <p className="text-lg text-white/90 leading-relaxed mb-4">
              Khanyisa has been allocated a {ADDRESSES.allocatedLand}. Our vision is
              to build a purpose-built, fully accessible center on this land — a space
              where persons with disabilities can access all our services under one roof.
            </p>
            <p className="text-white/80">
              This center will include therapy rooms, skills-training workshops, an
              accessible garden, and community gathering spaces. With your support, this
              dream can become a reality.
            </p>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
