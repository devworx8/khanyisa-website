import {
  Fence,
  Truck,
  Accessibility,
  UtensilsCrossed,
  SprayCan,
  Shovel,
  Monitor,
} from "lucide-react";
import { NEEDS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import Button from "@/components/ui/Button";

const iconMap: Record<string, React.ReactNode> = {
  fence: <Fence size={28} />,
  truck: <Truck size={28} />,
  accessibility: <Accessibility size={28} />,
  utensils: <UtensilsCrossed size={28} />,
  "spray-can": <SprayCan size={28} />,
  shovel: <Shovel size={28} />,
  monitor: <Monitor size={28} />,
};

export default function NeedsAppeal() {
  return (
    <section className="bg-warm-bg py-16 sm:py-20 px-4" aria-label="How you can help">
      <SectionHeading
        title="How You Can Help"
        subtitle="These are the resources we urgently need to serve our community"
      />

      <ScrollReveal>
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {NEEDS.map((need) => (
            <article
              key={need.label}
              className="bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-3" aria-hidden="true">
                {iconMap[need.icon]}
              </div>
              <h3 className="font-heading font-bold text-neutral-900 mb-1">
                {need.label}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {need.description}
              </p>
            </article>
          ))}
        </div>
      </ScrollReveal>

      <div className="text-center mt-10">
        <Button href="/donate" variant="secondary" size="lg">
          See All Needs
        </Button>
      </div>
    </section>
  );
}
