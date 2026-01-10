"use client";

import MainLayout from "@/src/layout/MainLayout";
import Statistics from "../../statistics/Statistics";
import Carousel from "../../carousel/Carousel";

const Home = () => {
  return (
    <MainLayout>
      <div className="h-[calc(100vh-5.125rem)] bg-gray-100 overflow-y-auto w-full custom-scrollbar">
        <div className="flex flex-col gap-3 w-full md:max-w-[88vw] max-w-[95vw] mx-auto py-6 px-4 md:px-0">
          <h1 className="text-xl md:text-2xl font-semibold text-primary-gray-80">
            Welcome, Ahmed
          </h1>
          <Statistics />
          <Carousel />
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
