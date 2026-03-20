import { Check } from "lucide-react";

const STEPS = [
  { number: 1, label: "Personal Information" },
  { number: 2, label: "Disability & Care" },
  { number: 3, label: "Services & Consent" },
] as const;

interface ProgressIndicatorProps {
  currentStep: 1 | 2 | 3;
  className?: string;
}

export default function ProgressIndicator({
  currentStep,
  className = "",
}: ProgressIndicatorProps) {
  return (
    <nav aria-label="Registration progress" className={className}>
      {/* Screen reader announcement */}
      <div aria-live="polite" className="sr-only">
        Step {currentStep} of 3: {STEPS[currentStep - 1].label}
      </div>

      <ol className="flex items-center justify-between">
        {STEPS.map((step, idx) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;
          const isUpcoming = currentStep < step.number;

          return (
            <li
              key={step.number}
              className="flex items-center flex-1 last:flex-none"
            >
              <div className="flex flex-col items-center">
                {/* Step circle */}
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors duration-200 ${
                    isCompleted
                      ? "bg-primary border-primary text-white"
                      : isCurrent
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-neutral-300 bg-white text-neutral-400"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <span className="text-sm font-bold">{step.number}</span>
                  )}
                </div>

                {/* Step label */}
                <span
                  className={`mt-2 text-xs sm:text-sm font-medium text-center max-w-[100px] ${
                    isCompleted || isCurrent
                      ? "text-primary"
                      : "text-neutral-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 sm:mx-4 mt-[-1.5rem] ${
                    isCompleted ? "bg-primary" : "bg-neutral-200"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
