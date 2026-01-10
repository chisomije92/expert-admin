import { Button } from "../button";
import ArrowLeft from "../icons/ArrowLeft";
import ArrowRight from "../icons/ArrowRight";

interface Props {
  monthLabel: string;
  onPrev: () => void;
  onNext: () => void;
}

export function CalendarHeader({ monthLabel, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <Button
        variant="custom"
        size="sm"
        onClick={onPrev}
        className="text-neutral-300"
      >
        <ArrowLeft />
      </Button>

      <span className="text-sm font-semibold text-white">{monthLabel}</span>

      <Button
        variant="custom"
        size="sm"
        onClick={onNext}
        className="text-neutral-300"
      >
        <ArrowRight />
      </Button>
    </div>
  );
}
