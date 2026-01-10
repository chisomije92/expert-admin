"use client";

import { useContext } from "react";
import { ModalContext } from "@/src/store/ModalProvider";
import { cn } from "@/src/lib/utils";

interface ModalRootProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalRoot({ children, className }: ModalRootProps) {
  const context = useContext(ModalContext);
  if (!context) return null;

  const { state, close } = context;

  if (!state.isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={cn(
        className,
        "fixed inset-0 z-50 flex items-center justify-center"
      )}
    >
      <div className="absolute inset-0 bg-black/60" onClick={close} />
      {children}
    </div>
  );
}

interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalContent({ children, className }: ModalContentProps) {
  return (
    <div
      className={cn(
        "relative z-10 max-w-md w-full rounded-xl bg-white shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
