"use client";

import dayjs from "dayjs";
import { useState } from "react";
import { CalendarHeader } from "./CalendarHeader";
import { CalendarGrid } from "./CalendarGrid";
import { cn } from "@/src/lib/utils";

interface CalendarProps {
  className?: string;
}

export function Calendar(className?: CalendarProps) {
  const [month, setMonth] = useState(dayjs());
  const [selected, setSelected] = useState<dayjs.Dayjs | null>(null);

  return (
    <div
      className={cn(
        "w-full max-w-xl  h-screen bg-[#0D0D0D] text-white rounded-xl overflow-hidden",
        className
      )}
    >
      <div className="mx-20 py-2">
        <CalendarHeader
          monthLabel={month.format("MMMM YYYY")}
          onPrev={() => setMonth(month.subtract(1, "month"))}
          onNext={() => setMonth(month.add(1, "month"))}
        />
      </div>

      <div className="grid grid-cols-7 text-xs text-neutral-400 border-t border-r border-l   border-primary-gray-80 mx-5">
        {["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"].map((d) => (
          <div
            key={d}
            className="text-center py-1 flex justify-start items-start px-[5.68px]  text-xxs border-primary-gray-80 border-r-[0.47px] border-l-[0.47px] text-primary-gray-200"
          >
            {d}
          </div>
        ))}
      </div>

      <CalendarGrid month={month} selected={selected} onSelect={setSelected} />
    </div>
  );
}
