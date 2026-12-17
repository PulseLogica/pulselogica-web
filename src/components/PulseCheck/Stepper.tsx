export default function Stepper({
  count,
  current,
  answeredCount,
  onStepClick,
}: {
  count: number;
  current: number;
  answeredCount: number;
  onStepClick: (index: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {Array.from({ length: count }).map((_, i) => {
        const isCurrent = i === current;
        const isAnswered = i < answeredCount;
        const isClickable = isAnswered || isCurrent;

        return (
          <button
            key={i}
            type="button"
            disabled={!isClickable}
            onClick={() => isClickable && onStepClick(i)}
            aria-label={`Question ${i + 1}`}
            aria-current={isCurrent ? "step" : undefined}
            className={`h-6 w-6 rounded-full text-[11px] font-semibold flex items-center justify-center transition disabled:cursor-not-allowed ${
              isCurrent
                ? "bg-amber text-onamber"
                : isAnswered
                ? "border-[1.5px] border-edge text-accent"
                : "border-[1.5px] border-track text-sec"
            }`}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}
