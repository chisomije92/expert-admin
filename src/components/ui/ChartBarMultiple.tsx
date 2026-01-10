"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./Charts";

export const description = "A multiple bar chart";

const chartConfig = {
  value1: {
    label: "Value 1",
    color: "hsla(240, 99%, 63%, 1)",
  },
  value2: {
    label: "Value 2",
    color: "hsla(152, 82%, 39%, 1)",
  },
  value3: {
    label: "Value 3",
    color: "hsla(4, 86%, 58%, 1)",
  },
} satisfies ChartConfig;

interface ChartBarMultipleProps {
  data: Record<string, number | string>[];
}

export function ChartBarMultiple({ data }: ChartBarMultipleProps) {
  return (
    <div className="mx-3 lg:w-[24vw]  bg-gray-50">
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={data} barCategoryGap="15%">
          <CartesianGrid vertical={false} horizontal={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={20}
            axisLine={false}
            tickFormatter={(value) => `${value.slice(0, 3)}`}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            domain={[0, 50]}
            ticks={[0, 10, 20, 30, 40, 50]}
            tickFormatter={(value) => `${value}m`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dashed" />}
          />
          <Bar dataKey="value1" fill="var(--color-value1)" radius={0} />
          <Bar dataKey="value2" fill="var(--color-value2)" radius={0} />
          <Bar dataKey="value3" fill="var(--color-value3)" radius={0} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
