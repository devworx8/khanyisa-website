import type { Metadata } from "next";
import { Share2 } from "lucide-react";
import { ORG, CONTACTS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/shared/ScrollReveal";
import VolunteerForm from "./VolunteerForm";

export const metadata: Metadata = { title: "Get Involved" };

const SHARE_TEXT = encodeURIComponent(
  `Check out ${ORG.name} — a community-driven NPO supporting persons with disabilities in Nellmapius, Pretoria. Learn more: https://khanyisadisabilitycenter.org.za`
);

export default function GetInvolvedPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Get Involved
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            There are many ways to make a difference — volunteer your time, partner with
            us, or simply spread the word.
          </p>
        </div>
      </section>

      {/* Volunteer Section */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="volunteer-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading
              title="Volunteer With Us"
              subtitle={`Join our team of ${ORG.volunteers}+ dedicated volunteers`}
            />
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-xl font-heading font-bold text-neutral-900 mb-4">
                  What Our Volunteers Do
                </h3>
                <ul className="space-y-3 text-neutral-700" role="list">
                  {[
                    "Conduct home visits to persons with disabilities",
                    "Help with cleaning and laundry at members' homes",
                    "Accompany members to clinic and hospital check-ups",
                    "Assist with food parcel distribution",
                    "Support community outreach events",
                    "Maintain the center and surrounding grounds",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* Placeholder for future image */}
                <div className="mt-8 bg-neutral-100 rounded-xl p-6 text-center text-neutral-500 text-sm border-2 border-dashed border-neutral-300">
                  <p>📷 volunteers-ppe-supplies.jpg would go here</p>
                </div>
              </div>

              <VolunteerForm email={CONTACTS[0].email} />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Partner With Us */}
      <ScrollReveal>
        <section className="bg-warm-bg py-16 px-4" aria-labelledby="partner-heading">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading
              title="Partner With Us"
              subtitle="For organisations and businesses"
            />
            <p className="text-lg text-neutral-700 leading-relaxed max-w-2xl mx-auto mb-6">
              We welcome partnerships with organisations, businesses, and government
              bodies committed to disability inclusion. Whether through sponsorship,
              in-kind donations, skills transfer, or infrastructure support — your
              partnership helps us sustain and expand our programs for over{" "}
              {ORG.membersServed} members.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Contact Us to Partner
            </Button>
          </div>
        </section>
      </ScrollReveal>

      {/* Spread the Word */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="share-heading">
          <div className="max-w-3xl mx-auto text-center">
            <Share2 className="w-10 h-10 text-primary mx-auto mb-4" aria-hidden="true" />
            <SectionHeading
              title="Spread the Word"
              subtitle="Help others discover Khanyisa"
            />
            <p className="text-neutral-700 mb-8">
              Sharing our story costs nothing but can change everything. Tell your
              friends, family, and colleagues about the work we&apos;re doing.
            </p>
            <Button
              href={`https://wa.me/?text=${SHARE_TEXT}`}
              external
              variant="secondary"
              size="lg"
            >
              Share on WhatsApp
            </Button>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
