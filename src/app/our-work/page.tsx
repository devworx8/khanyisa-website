import type { Metadata } from "next";
import Image from "next/image";
import { Hammer } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = { title: "Our Work" };

/** Map service title → curated images with alt text */
const SERVICE_IMAGES: Record<string, { src: string; alt: string }[]> = {
  "Home-Based Care": [
    { src: "/images/homecare-laundry-indoor.jpg", alt: "Volunteer helping with indoor laundry for a member" },
    { src: "/images/homecare-laundry-outdoor.jpg", alt: "Volunteer doing outdoor laundry at a member's home" },
    { src: "/images/volunteers-yardwork.jpg", alt: "Volunteers maintaining the yard at a member's home" },
  ],
  "Health Support": [
    { src: "/images/volunteer-carrying-member.jpg", alt: "Volunteer carrying a member to a clinic appointment" },
    { src: "/images/wheelchair-new.jpg", alt: "New wheelchair provided to a member in need" },
  ],
  "Food Security & Nutrition": [
    { src: "/images/food-parcel-distribution.jpg", alt: "Food parcels being distributed to community members" },
  ],
  "Community Outreach": [
    { src: "/images/community-gathering.jpg", alt: "Community gathering event hosted by Khanyisa" },
  ],
};

function ServiceImages({ images }: { images: { src: string; alt: string }[] }) {
  if (images.length === 1) {
    return (
      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-md">
        <Image src={images[0].src} alt={images[0].alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3">
      {images.map((img, i) => (
        <div key={img.src} className={`relative rounded-xl overflow-hidden shadow-md ${i === 0 && images.length === 3 ? "col-span-2 h-48" : "h-40"}`}>
          <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
        </div>
      ))}
    </div>
  );
}

export default function OurWorkPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Our Work
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Five core programs that uplift persons with disabilities in Nellmapius and Mamelodi.
          </p>
        </div>
      </section>

      {/* Service Sections — alternating layout */}
      {SERVICES.map((service, index) => {
        const images = SERVICE_IMAGES[service.title];
        const isEven = index % 2 === 0;
        const hasImages = images && images.length > 0;

        return (
          <ScrollReveal key={service.title}>
            <section
              className={`py-16 px-4 ${index % 2 === 1 ? "bg-warm-bg" : ""}`}
              aria-labelledby={`service-${index}`}
            >
              <div className="max-w-5xl mx-auto">
                <div className={`grid md:grid-cols-2 gap-10 items-center ${!isEven && hasImages ? "md:[direction:rtl] md:[&>*]:![direction:ltr]" : ""}`}>
                  {/* Text */}
                  <div>
                    <h2
                      id={`service-${index}`}
                      className="text-2xl md:text-3xl font-heading font-bold text-neutral-900 mb-4"
                    >
                      {service.title}
                    </h2>
                    <p className="text-neutral-700 leading-relaxed text-lg">
                      {service.description}
                    </p>
                  </div>

                  {/* Images or placeholder */}
                  {hasImages ? (
                    <ServiceImages images={images} />
                  ) : (
                    <div className="bg-primary/10 rounded-xl p-10 flex flex-col items-center justify-center text-center min-h-[200px]">
                      <Hammer className="w-12 h-12 text-primary mb-4" aria-hidden="true" />
                      <p className="text-neutral-700 font-semibold">
                        Programs in development — empowering independence through trades and skills.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </ScrollReveal>
        );
      })}

      {/* CTA */}
      <ScrollReveal>
        <section className="bg-primary-dark py-16 px-4" aria-labelledby="cta-heading">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="cta-heading" className="text-3xl font-heading font-bold text-white mb-4">
              Want to Help?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Your support keeps these programs running for over 120 persons with disabilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/donate" size="lg">
                Donate Now
              </Button>
              <Button href="/get-involved" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-dark">
                Get Involved
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
