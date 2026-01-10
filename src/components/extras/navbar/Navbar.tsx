"use client";

import Image from "next/image";
import { Button } from "../../ui/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/Tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/Popover";
import { Calendar } from "../../ui/calendar/Calendar";
import ChevronLeft from "../../ui/icons/ChevronLeft";
import CloseIcon from "../../ui/icons/CloseIcon";
import { useModal } from "@/src/hooks/useModal";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

import HamburgerIcon from "../../ui/icons/HamburgerIcon";
import { ROUTE_PATHS } from "@/src/constants/routes";
import { useMobileMenu } from "@/src/hooks/useMobileMenu";
import { NAV_BAR_ITEMS } from "@/src/constants/navbar-items";

const Navbar = () => {
  const { open: openModal } = useModal();

  const { isMobileMenuOpen, toggleMobileMenu } = useMobileMenu();

  const handleOpenModal = (id: string) => {
    if (!id) return;
    if (id === "calculator") openModal("BudgetModal");
  };
  return (
    <div className="flex flex-col">
      <div className="h-20.5 w-full bg-primary-green-700 px-4 md:px-8 text-white flex items-center justify-center">
        <div className="flex justify-between w-full max-w-[88vw]">
          <div className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt="logo"
              width={100}
              height={100}
              className="w-32 md:w-50"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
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
                      <PopoverContent className="bg-[#0D0D0D] min-w-98">
                        <div className="flex justify-between items-center bg-foreground h-12.5 py-6 w-full px-5">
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
                  <Tooltip key={item.id} position="bottom">
                    <TooltipTrigger>
                      <Button
                        variant="custom"
                        size="sm"
                        onClick={() => handleOpenModal(item.id)}
                        className="mt-2"
                      >
                        <item.comp />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent className="bg-gray-800 text-white">
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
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

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              variant="custom"
              disabled={true}
              className="w-8 h-8 rounded-full bg-white text-primary-green-700 text-sm font-medium"
            >
              D
            </Button>
            <Button
              variant="custom"
              onClick={toggleMobileMenu}
              className="text-white p-2"
            >
              <HamburgerIcon />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary-green-700 px-4 py-4">
          <div className="flex flex-wrap gap-3 mb-4">
            {NAV_BAR_ITEMS.map((item) => (
              <Tooltip key={item.id} position="bottom">
                <TooltipTrigger>
                  <Button
                    variant="custom"
                    size="sm"
                    onClick={() => handleOpenModal(item.id)}
                    className="text-white bg-primary-green-700 p-2 rounded"
                  >
                    <item.comp />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-gray-800 text-white">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      )}
      {/* Desktop Navigation Bar */}
      <div className="hidden md:flex justify-center items-center py-2 px-8 border-t border-b border-primary-gray-40">
        <div className="bg-white flex items-center py-4 justify-between w-full md:max-w-[88vw] max-w-[95vw]">
          {ROUTE_PATHS.map((item) => {
            return (
              <Link href={item.href} key={item.id}>
                <div
                  className={cn(
                    "flex items-center gap-2",
                    item.id === "dashboard" &&
                      "bg-primary-green-300 font-semibold px-5 py-2 rounded-md text-primary-green-800"
                  )}
                >
                  <item.comp />
                  <p className="text-sm text-primary-gray-60">{item.label}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden bg-white border-t border-b border-primary-gray-40 px-4 py-2">
        <div className="flex overflow-x-auto gap-4 pb-2">
          {ROUTE_PATHS.map((item) => {
            return (
              <Link href={item.href} key={item.id} className="flex shrink-0">
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 p-2 rounded-md min-w-16",
                    item.id === "dashboard" &&
                      "bg-primary-green-300 font-semibold text-primary-green-800"
                  )}
                >
                  <item.comp className="w-5 h-5" />
                  <p className="text-xs text-primary-gray-60 text-center">
                    {item.label}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
