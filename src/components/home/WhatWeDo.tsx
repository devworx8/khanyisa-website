import { Home, Hammer, Users } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import Button from "@/components/ui/Button";

const services = [
  {
    title: "Home-Based Care",
    description:
      "Volunteers visit homes of persons with disabilities, providing cleaning, laundry, and essential household support.",
    imageSrc: "/images/volunteers-yardwork.jpg",
    imageAlt:
      "Volunteers doing yard work at the home of a community member with a disability",
    icon: <Home size={32} />,
  },
  {
    title: "Skills Training",
    description:
      "Programs in woodwork, carpentry, and other trades to foster independence, confidence, and employability.",
    icon: <Hammer size={32} />,
  },
  {
    title: "Community Outreach",
    description:
      "Engagement initiatives promoting inclusivity and social cohesion through gatherings and support groups.",
    imageSrc: "/images/community-gathering.jpg",
    imageAlt:
      "Community members gathering at a Khanyisa outreach event in Nellmapius",
    icon: <Users size={32} />,
  },
];

export default function WhatWeDo() {
  return (
    <section className="py-16 sm:py-20 px-4" aria-label="What we do">
      <SectionHeading
        title="What We Do"
        subtitle="Providing care, training, and community to those who need it most"
      />

      <ScrollReveal>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              title={service.title}
              description={service.description}
              imageSrc={service.imageSrc}
              imageAlt={service.imageAlt}
              icon={service.icon}
            />
          ))}
        </div>
      </ScrollReveal>

      <div className="text-center mt-10">
        <Button href="/our-work" variant="primary">
          See All Our Work
        </Button>
      </div>
    </section>
  );
}
