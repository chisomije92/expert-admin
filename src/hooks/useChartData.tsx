import { useState } from "react";
import { TPeriod } from "../types/period";

const chartData = [
  { month: "January", value1: 35, value2: 29, value3: 10 },
  { month: "February", value1: 5, value2: 29, value3: 10 },
  { month: "March", value1: 15, value2: 5, value3: 10 },
  { month: "April", value1: 15, value2: 25, value3: 10 },
  { month: "May", value1: 10, value2: 10, value3: 10 },
  { month: "June", value1: 35, value2: 48, value3: 10 },
  { month: "July", value1: 25, value2: 35, value3: 15 },
  { month: "August", value1: 25, value2: 5, value3: 15 },
  { month: "September", value1: 35, value2: 40, value3: 10 },
];

export const useChartData = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<TPeriod>("1 Year");

  const handleSelectPeriod = (period: TPeriod) => {
    setSelectedPeriod(period);
  };

  return {
    chartData,
    selectedPeriod,
    handleSelectPeriod,
  };
};
