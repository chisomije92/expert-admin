import React from "react";
import { Button } from "../ui/button";
import ChatIcon from "../ui/icons/ChatIcon";
import { cn } from "@/src/lib/utils";
import { CAROUSEL_CONTENT } from "@/src/constants/carousel";

const Carousel = () => {
  return (
    <div className="py-3">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAROUSEL_CONTENT.map((item, index) => (
          <div key={item.id} className="relative">
            <div className="relative h-64 md:h-71.5 rounded-2xl overflow-hidden z-5">
              <div
                className={cn(
                  "w-full h-full bg-cover bg-center relative",
                  item.imgClass
                )}
              >
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                  <h3 className="text-sm font-medium mb-2 uppercase">
                    {item.title}
                  </h3>
                  <p className="text-lg font-semibold">{item.desc}</p>
                </div>
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {Array.from({ length: item.dots }).map((_, index) => (
                  <Button
                    key={index}
                    variant="custom"
                    className={cn(
                      "w-2 h-2 rounded-full opacity-100 p-0 bg-gray-500",
                      index === 0 && "bg-white"
                    )}
                  />
                ))}
              </div>
            </div>
            {CAROUSEL_CONTENT.length - 1 === index && (
              <div className="absolute -right-4 top-16 z-20">
                <Button variant="custom" size="sm">
                  <ChatIcon />
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
