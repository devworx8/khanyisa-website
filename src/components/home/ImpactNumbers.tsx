"use client";

import Counter from "@/components/ui/Counter";
import ScrollReveal from "@/components/shared/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { end: 120, suffix: "+", label: "Members Served" },
  { end: 60, suffix: "+", label: "Households Assisted" },
  { end: 20, suffix: "", label: "Active Volunteers" },
  { end: 7, suffix: "+", label: "Years of Service" },
];

export default function ImpactNumbers() {
  return (
    <section className="bg-neutral-100 py-16 sm:py-20 px-4" aria-label="Our impact in numbers">
      <SectionHeading
        title="Our Impact"
        subtitle="Real numbers, real lives changed in our community"
      />

      <ScrollReveal>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((stat) => (
            <Counter
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
              duration={2000}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
