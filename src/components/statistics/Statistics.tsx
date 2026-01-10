"use client";

import Link from "next/link";
import { cn } from "@/src/lib/utils";

import { Button } from "../ui/button";
import ThreeDArrowLeft from "../ui/icons/ThreeDArrowLeft";
import ThreeDArrowRight from "../ui/icons/ThreeDArrowRight";
import { ChartBarMultiple } from "../ui/ChartBarMultiple";
import House2 from "../ui/icons/House2";
import UserIcon from "../ui/icons/UserIcon";
import { useChartData } from "@/src/hooks/useChartData";
import { TPeriod } from "@/src/types/period";
import { STATS_CONTENT } from "@/src/constants/stats";
const Statistics = () => {
  const { chartData, selectedPeriod, handleSelectPeriod } = useChartData();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 border rounded-2xl border-primary-gray-20 bg-white">
        <div className="flex flex-col gap-1 border-b border-primary-gray-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-5 py-3 gap-3">
            <div className="flex flex-col gap-2">
              <h4 className="text-main-black text-lg md:text-xl font-semibold">
                Sales Overview
              </h4>
              <p className="text-mid-gray text-xs">
                Showing overview Jan 2022 - Sep 2022
              </p>
            </div>
            <div>
              <Button
                variant="outline"
                className="text-xs text-main-black py-2 md:py-4 px-4 md:px-8 font-medium"
              >
                View Transactions
              </Button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end gap-2 md:gap-3 md:px-5 px-2 py-2">
            {["1 Week", "1 Month", "1 Year"].map((item) => (
              <Button
                key={item}
                variant="custom"
                className={cn(
                  "text-xs md:text-sm text-primary-gray-60 py-2 px-3 md:px-4 h-auto",
                  selectedPeriod === item &&
                    "font-semibold bg-primary-gray-40 rounded-lg"
                )}
                onClick={() => handleSelectPeriod(item as TPeriod)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:px-5 px-2 py-4">
          <div className="relative order-2 md:order-1">
            <Button
              variant="custom"
              disabled={true}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-primary-gray-20 p-1 h-7 w-7 rounded-full"
            >
              <ThreeDArrowLeft />
            </Button>
            <Button
              variant="custom"
              className="absolute -right-1 top-1/2 -translate-y-1/2 z-10 bg-primary-gray-20 p-1 h-7 w-7 rounded-full"
            >
              <ThreeDArrowRight height={20} width={20} />
            </Button>
            <ChartBarMultiple
              data={chartData as unknown as Record<string, string>[]}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-6 order-1 md:order-2">
            {STATS_CONTENT.map((item) => (
              <div
                key={item.id}
                className="bg-white px-3 md:px-4 py-3 md:py-0 border border-primary-gray-20 rounded-xl flex flex-col gap-2 justify-center"
              >
                <p
                  className={cn(
                    "text-primary-purple-500 text-sm md:text-xl font-semibold break-words",
                    item.id === "mrr" && "text-primary-green-500",
                    item.id === "commission" && "text-primary-teal-500",
                    item.id === "gmv" && "text-error-500"
                  )}
                >
                  {item.amount}
                </p>
                <div className="flex flex-col md:flex-row gap-1 md:gap-3 items-start md:items-center mt-2">
                  <p className="text-primary-gray-60 text-xs font-medium">
                    {item.label}
                  </p>
                  <div className="flex gap-1 items-center">
                    <item.icon
                      className={cn(
                        "text-primary-green-500 w-3 h-3",
                        item.id === "mrr" && "text-primary-green-500",
                        item.id === "commission" && "text-primary-teal-500",
                        item.id === "gmv" && "text-error-500"
                      )}
                    />
                    <p className="text-primary-gray-60 text-xs">
                      {item.percent}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 flex flex-col gap-5 h-full">
        <div className="h-1/2 border rounded-2xl border-primary-gray-20 bg-white">
          <div className="flex justify-between items-center md:px-5 px-2 py-5 border-b border-primary-gray-20 bg-[#F9FAFB]">
            <div className="flex items-center gap-3">
              <House2 />
              <p className="text-sm text-primary-gray-800 font-medium">
                Listings Overview
              </p>
            </div>
            <Link
              href="#"
              className="flex gap-2 text-xs items-center text-primary-blue-700 medium"
            >
              View All <span>{">"}</span>
            </Link>
          </div>
          <div className="flex justify-between items-center px-5 py-4 mt-3">
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Total</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                1.8k
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Active</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                80
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Archived</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                1k
              </p>
            </div>
          </div>
        </div>
        <div className="h-1/2 border rounded-2xl border-primary-gray-20 bg-white">
          <div className="flex justify-between items-center px-5 py-5 border-b border-primary-gray-20 bg-[#F9FAFB]">
            <div className="flex items-center gap-3">
              <UserIcon stroke="#4545FE" />
              <p className="text-sm text-primary-gray-800 font-medium">
                Users Overview
              </p>
            </div>
            <Link
              href="#"
              className="flex gap-2 text-xs items-center text-primary-blue-700 medium"
            >
              View All <span>{">"}</span>
            </Link>
          </div>
          <div className="flex justify-between items-center px-5 py-4 mt-3">
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Total</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                20.7k
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Riders</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                8.5K
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-mid-gray-10 text-sm medium">Subscribers</p>
              <p className="text-primary-gray-910 text-xl md:text-2xl font-semibold">
                7.5k
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
