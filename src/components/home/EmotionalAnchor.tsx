import Image from "next/image";

export default function EmotionalAnchor() {
  return (
    <section
      className="relative py-24 sm:py-32 overflow-hidden"
      aria-label="Inspirational quote"
    >
      <Image
        src="/images/volunteer-carrying-member.jpg"
        alt="A volunteer carrying a community member with a disability, showing care and compassion"
        fill
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-neutral-900/70" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <blockquote>
          <p className="text-xl sm:text-2xl md:text-3xl font-accent italic text-white leading-relaxed">
            &ldquo;Together, let&rsquo;s create a world where every person,
            regardless of ability, can live a fulfilling and purposeful
            life.&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}
