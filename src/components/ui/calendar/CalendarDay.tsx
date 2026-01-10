import dayjs from "dayjs";
import { cn } from "@/src/lib/utils";

interface Props {
  day: dayjs.Dayjs;
  isCurrentMonth: boolean;
  isSelected: boolean;
  onSelect: (day: dayjs.Dayjs) => void;
}

export function CalendarDay({
  day,
  isCurrentMonth,
  isSelected,
  onSelect,
}: Props) {
  const isFirstOfMonth = day.date() === 1;

  return (
    <button
      onClick={() => onSelect(day)}
      className={cn(
        "h-18 flex  justify-start items-start p-[5.68px]  text-xs transition ",
        "border-[0.47px] border-primary-gray-80",
        isCurrentMonth
          ? "text-primary-gray-200"
          : "text-primary-gray-100 opacity-70"
      )}
    >
      <span
        className={cn(
          "text-xxs font-medium flex gap-1 items-center uppercase",
          isSelected &&
            "bg-primary-blue-600 text-white rounded-full w-6.5 h-4 py-.0.5 px-2  flex justify-center"
        )}
      >
        {isFirstOfMonth && (
          <span className=" leading-none">{day.format("MMM")}</span>
        )}
        <span className="mt-[.85px]">{day.date()}</span>
      </span>
    </button>
  );
}
