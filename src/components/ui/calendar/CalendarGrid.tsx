import dayjs from "dayjs";
import { CalendarDay } from "./CalendarDay";
import { getCalendarDays } from "@/src/lib/utils";

interface Props {
  month: dayjs.Dayjs;
  selected: dayjs.Dayjs | null;
  onSelect: (day: dayjs.Dayjs) => void;
}

export function CalendarGrid({ month, selected, onSelect }: Props) {
  const days = getCalendarDays(month);

  return (
    <div className="grid grid-cols-7 border-[0.47px] border-primary-gray-80 mx-5">
      {days.map((day) => (
        <CalendarDay
          key={day.toString()}
          day={day}
          isCurrentMonth={day.month() === month.month()}
          isSelected={selected?.isSame(day, "day") ?? false}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
