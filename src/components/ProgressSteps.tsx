import {Check} from "lucide-react";

const steps = [
  "Required",
  "Basics",
  "Package",
  "Strategy",
  "Preview",
  "Applied"
];

export function ProgressSteps({
  currentStep,
  onStepChange
}: {
  currentStep: number;
  onStepChange: (step: number) => void;
}) {
  return (
    <div className="mb-5 rounded-lg border border-shopify-border bg-white p-3 shadow-admin">
      <ol className="grid grid-cols-2 gap-2 md:grid-cols-6">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCurrent = currentStep === stepNumber;
          const isComplete = currentStep > stepNumber;

          return (
            <li key={label}>
              <button
                aria-current={isCurrent ? "step" : undefined}
                className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm transition ${
                  isCurrent
                    ? "bg-[#EAF5EA] font-semibold text-[#005C45]"
                    : "text-shopify-secondary hover:bg-shopify-hover"
                }`}
                onClick={() => onStepChange(stepNumber)}
                type="button"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                    isComplete
                      ? "border-[#008060] bg-[#008060] text-white"
                      : isCurrent
                        ? "border-[#008060] text-[#005C45]"
                        : "border-shopify-border text-shopify-secondary"
                  }`}
                >
                  {isComplete ? <Check className="h-3 w-3" /> : stepNumber}
                </span>
                <span className="truncate">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
