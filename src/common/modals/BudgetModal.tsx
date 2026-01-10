"use client";

import { Button } from "@/src/components/ui/button";
import GraphIcon from "@/src/components/ui/icons/GraphIcon";
import SettingIcon from "@/src/components/ui/icons/SettingIcon";
import TrendUpIcon from "@/src/components/ui/icons/TrendUp";
import { ModalContent, ModalRoot } from "@/src/components/ui/Modal";
import Image from "next/image";

const BUDGET_MODAL_CONTENT = [
  {
    id: 1,
    comp: SettingIcon,
    title: "Set up annual budgets by account category",
    description:
      "Allocate funds across income and expense lines with full visibility.",
  },
  {
    id: 2,
    comp: TrendUpIcon,
    title: "Track actuals vs budget in real time",
    description:
      "See how your community is performing against plan, month by month.",
  },

  {
    id: 3,
    comp: GraphIcon,
    title: "Adjust figures and forecast with ease",
    description:
      "Edit amounts, apply percentage changes, or roll forward last year’s data—all in one place.",
  },
];
const BudgetModal = () => {
  return (
    <ModalRoot>
      <ModalContent className=" bg-red-500  shadow-lg flex flex-col ">
        <div className=" bg-primary-blue-800 h-[16.313rem] rounded-t-lg">
          <div className="w-full h-full px-8 flex justify-end items-end">
            <Image
              src={"/images/Sketch.png"}
              width={300}
              height={300}
              className="object-contain w-12/12 h-[13.313rem] translate-y-3  "
              alt={"sketch"}
            />
          </div>
        </div>
        <div className="bg-white p-6 rounded-b-lg px-10">
          <div className="flex flex-col gap-4 px-2">
            {BUDGET_MODAL_CONTENT.map((item) => (
              <div className="flex items-center gap-4" key={item.id}>
                <item.comp className="shrink-0" />

                <div className="flex flex-col gap-2 ">
                  <p className="text-base font-semibold text-main-black ">
                    {item.title}
                  </p>
                  <p className="text-xs text-mid-gray">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="dark" className="w-full rounded-full mt-6 py-6">
            Create Budget
          </Button>
        </div>
      </ModalContent>
    </ModalRoot>
  );
};

export default BudgetModal;
