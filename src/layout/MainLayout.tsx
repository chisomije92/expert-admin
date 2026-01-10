"use client";

import Navbar from "../components/extras/navbar/Navbar";
import { cn } from "../lib/utils";
import ModalLayout from "./ModalLayout";

interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const MainLayout = ({ children, className }: MainLayoutProps) => {
  return (
    <ModalLayout>
      <div
        className={cn(
          "max-h-screen w-screen overflow-hidden flex flex-col",
          className
        )}
      >
        <Navbar />
        {children}
      </div>
    </ModalLayout>
  );
};

export default MainLayout;
