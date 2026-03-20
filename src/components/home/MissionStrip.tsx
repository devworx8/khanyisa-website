import { MISSION, ORG } from "@/lib/constants";

export default function MissionStrip() {
  return (
    <section className="bg-primary py-12 px-4" aria-label="Our mission">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-white text-lg sm:text-xl leading-relaxed mb-4">
          {MISSION}
        </p>
        <p className="font-accent italic text-white/80 text-base sm:text-lg">
          &ldquo;{ORG.motto}&rdquo;
        </p>
      </div>
    </section>
  );
}
