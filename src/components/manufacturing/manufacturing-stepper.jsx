import { Check } from "lucide-react";

const steps = [
  "رفع صورة القطعة",
  "مساعد التصوير والقياس",
  "مراجعة وإرسال الطلب",
];

export default function ManufacturingStepper({ currentStep = 1 }) {
  return (
    <div className="flex w-full items-start">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <div
            key={step}
            className="relative flex flex-1 flex-col items-center gap-2"
          >
            <div
              className={`relative z-10 flex size-11 items-center justify-center rounded-full border text-xl font-semibold ${
                isActive || isCompleted
                  ? "border-success bg-success text-inverse-text"
                  : "border-border bg-input text-text"
              }`}
            >
              {isCompleted ? <Check size={22} /> : stepNumber}
            </div>

            <span
              className={`text-center text-sm leading-[30px] ${
                isActive
                  ? "font-medium text-text"
                  : "font-normal text-muted"
              }`}
            >
              {step}
            </span>

            {index < steps.length - 1 && (
              <span className="absolute start-1/2 top-[21px] -z-0 h-0.5 w-full bg-border" />
            )}
          </div>
        );
      })}
    </div>
  );
}