import { MILESTONES } from "@/lib/constants";

interface TimelineProps {
  milestones?: readonly {
    year: string;
    title: string;
    description: string;
  }[];
}

export default function Timeline({ milestones = MILESTONES }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="space-y-12">
        {milestones.map((milestone, index) => (
          <div
            key={milestone.year}
            className={`relative flex flex-col md:flex-row items-start gap-6 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Dot */}
            <div
              className="absolute left-4 md:left-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-md -translate-x-1/2 z-10"
              aria-hidden="true"
            />

            {/* Content */}
            <div
              className={`ml-10 md:ml-0 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
              }`}
            >
              <span className="inline-block bg-primary text-white text-sm font-bold px-3 py-1 rounded-full mb-2">
                {milestone.year}
              </span>
              <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">
                {milestone.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {milestone.description}
              </p>
            </div>

            {/* Spacer for alternating layout */}
            <div className="hidden md:block md:w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
