import type { Metadata } from "next";
import Image from "next/image";
import { Users, Home, Heart, CalendarDays } from "lucide-react";
import { ORG } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/shared/ScrollReveal";
import Timeline from "@/components/shared/Timeline";
import PhotoGallery from "@/components/shared/PhotoGallery";

export const metadata: Metadata = { title: "Our Impact" };

const STATS = [
  { icon: Users, value: `${ORG.membersServed}+`, label: "Members Served" },
  { icon: Home, value: `${ORG.householdsAssisted}+`, label: "Households Assisted" },
  { icon: Heart, value: `${ORG.volunteers}`, label: "Active Volunteers" },
  { icon: CalendarDays, value: `${ORG.yearsOfService}+`, label: "Years of Service" },
];

const GALLERY_IMAGES = [
  { src: "/images/members-at-center.jpg", alt: "Members gathering at Khanyisa Disability Center" },
  { src: "/images/community-gathering.jpg", alt: "Community gathering hosted by Khanyisa" },
  { src: "/images/volunteers-yardwork.jpg", alt: "Volunteers doing yardwork for a member" },
  { src: "/images/homecare-laundry-outdoor.jpg", alt: "Volunteer assisting with outdoor laundry" },
  { src: "/images/food-parcel-distribution.jpg", alt: "Food parcels being distributed" },
  { src: "/images/volunteer-carrying-member.jpg", alt: "Volunteer carrying a member to a clinic" },
  { src: "/images/stakeholder-meeting.jpg", alt: "Stakeholder meeting with community leaders" },
  { src: "/images/wheelchair-new.jpg", alt: "New wheelchair provided to a member" },
  { src: "/images/wheelchair-worn.jpg", alt: "Worn wheelchair highlighting the need for replacements" },
  { src: "/images/homecare-laundry-indoor.jpg", alt: "Volunteer helping with indoor laundry" },
];

export default function ImpactPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Our Impact
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Making a measurable difference in the lives of persons with disabilities since {ORG.founded}.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="timeline-heading">
          <div className="max-w-4xl mx-auto">
            <SectionHeading title="Our Journey" subtitle="Key milestones since we began" />
            <Timeline />
          </div>
        </section>
      </ScrollReveal>

      {/* Before / After Comparison */}
      <ScrollReveal>
        <section className="bg-warm-bg py-16 px-4" aria-labelledby="comparison-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading title="Before &amp; After" subtitle="The difference your support makes" />
            <div className="grid md:grid-cols-2 gap-8">
              <figure className="text-center">
                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-md mb-4">
                  <Image
                    src="/images/wheelchair-worn.jpg"
                    alt="A worn, damaged wheelchair — the reality many members face"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="text-neutral-700 font-semibold">
                  The reality many face
                </figcaption>
              </figure>
              <figure className="text-center">
                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-md mb-4">
                  <Image
                    src="/images/wheelchair-new.jpg"
                    alt="A brand-new wheelchair — what your support provides"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="text-neutral-700 font-semibold">
                  What your support provides
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Our Community */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="community-heading">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading title="Our Community" subtitle="The people at the heart of everything we do" />
            <p className="text-lg text-neutral-700 leading-relaxed max-w-2xl mx-auto">
              Khanyisa serves over {ORG.membersServed} persons with disabilities — both male and female
              members of all ages. We provide a safe, supportive environment where every individual is
              seen, heard, and empowered to participate fully in their community.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Statistics Bar */}
      <ScrollReveal>
        <section className="bg-primary py-14 px-4" aria-label="Impact statistics">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="w-8 h-8 text-secondary mx-auto mb-2" aria-hidden="true" />
                <p className="text-3xl md:text-4xl font-heading font-bold text-white">{value}</p>
                <p className="text-white/80 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Photo Gallery */}
      <ScrollReveal>
        <section className="py-16 px-4" aria-labelledby="gallery-heading">
          <div className="max-w-6xl mx-auto">
            <SectionHeading title="Gallery" subtitle="Moments from our work in the community" />
            <PhotoGallery images={GALLERY_IMAGES} />
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="bg-primary-dark py-16 px-4" aria-labelledby="impact-cta">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="impact-cta" className="text-3xl font-heading font-bold text-white mb-4">
              Help Us Create More Impact
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Every contribution — no matter the size — changes lives in our community.
            </p>
            <Button href="/donate" size="lg">
              Donate Now
            </Button>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
