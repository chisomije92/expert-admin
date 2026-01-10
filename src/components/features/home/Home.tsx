"use client";

import Image from "next/image";
import { Button } from "../../ui/button";
import Calculator from "../../ui/icons/Calculator";
import Wallet from "../../ui/icons/Wallet";
import Search from "../../ui/icons/Search";
import Shop from "../../ui/icons/Shop";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/Tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/Popover";
import CalendarIcon from "../../ui/icons/CalendarIcon";
import { Calendar } from "../../ui/calendar/Calendar";
import ChevronLeft from "../../ui/icons/ChevronLeft";
import CloseIcon from "../../ui/icons/CloseIcon";
import { useModal } from "@/src/hooks/useModal";
import ModalLayout from "@/src/layout/ModalLayout";

const Home = () => {
  const { open: openModal } = useModal();
  const NAV_BAR_ITEMS = [
    {
      id: "calculator",
      comp: Calculator,
      onClick: () => openModal("BudgetModal"),
    },
    {
      id: "calendar",
      comp: CalendarIcon,
    },
    {
      id: "search",
      comp: Search,
    },
    {
      id: "wallet",
      comp: Wallet,
    },
    {
      id: "shop",
      comp: Shop,
    },
  ];
  return (
    <ModalLayout>
      <div className="max-h-screen w-screen overflow-hidden flex flex-col gap-2">
        <div className="h-20.5 w-full bg-primary-green-700 px-8  text-white flex items-center">
          <div className="flex justify-between w-full">
            <div className="flex items-center">
              <Image
                src="/logo.svg"
                alt="logo"
                width={100}
                height={100}
                className="w-50"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {NAV_BAR_ITEMS.map((item) => {
                  if (item.id === "calendar") {
                    return (
                      <Popover key={item.id}>
                        <PopoverTrigger>
                          <Button key={item.id} variant="custom" size="sm">
                            <item.comp />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="bg-[#0D0D0D]  min-w-98">
                          <div className="flex justify-between items-center bg-foreground h-12.5 py-6  w-full px-5">
                            <div className="flex gap-3 items-center">
                              <Button variant="custom" size="sm">
                                <ChevronLeft />
                              </Button>
                              <h4 className="text-white text-lg font-semibold">
                                Calendar
                              </h4>
                            </div>
                            <PopoverTrigger>
                              <Button variant="custom" size="sm">
                                <CloseIcon />
                              </Button>
                            </PopoverTrigger>
                          </div>
                          <Calendar className="min-w-200 bg-red-500 hidden" />
                        </PopoverContent>
                      </Popover>
                    );
                  }
                  return (
                    <Button
                      key={item.id}
                      variant="custom"
                      size="sm"
                      onClick={item?.onClick}
                    >
                      <item.comp />
                    </Button>
                  );
                })}
              </div>
              <div>
                <Button
                  variant="custom"
                  disabled={true}
                  className="relative isolate flex items-center justify-center w-10 h-10 rounded-full bg-white text-primary-green-700 text-[1.4375rem] font-medium transition-[box-shadow,transform] duration-200 ease-out hover:scale-[1.03] shadow-[0_0_0_0px_white] hover:shadow-[0_0_0_2px_white,0_0_0_6px_white]"
                >
                  D
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[calc(100vh-5.125rem)] bg-red-500 overflow-y-auto w-full custom-scrollbar">
          Body
        </div>
      </div>
    </ModalLayout>
  );
};

export default Home;
