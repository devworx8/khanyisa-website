import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <Image
        src="/images/community-gathering.jpg"
        alt="Khanyisa Disability Center community members gathered together at an event"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-neutral-900/65" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
          Giving Hands in Need
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Empowering persons with disabilities in Nellmapius and Mamelodi,
          Pretoria
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/donate" variant="secondary" size="lg">
            Donate Now
          </Button>
          <Button
            href="/get-involved"
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-neutral-900"
          >
            Get Involved
          </Button>
        </div>
      </div>
    </section>
  );
}
