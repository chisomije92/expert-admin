"use client";

import { cn } from "@/src/lib/utils";
import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react";

type TooltipPosition = "top" | "bottom" | "left" | "right";

interface TooltipContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  position: TooltipPosition;
  delay: number;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

const positions: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full right-0 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function Tooltip({
  children,
  position = "bottom",
  delay = 150,
}: {
  children: ReactNode;
  position?: TooltipPosition;
  delay?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <TooltipContext.Provider value={{ open, setOpen, position, delay }}>
      <span className="relative inline-flex group data-[popover-open=true]:[&>*:hover]:opacity-0!">
        {children}
      </span>
    </TooltipContext.Provider>
  );
}

export function TooltipTrigger({ children }: { children: ReactNode }) {
  const { setOpen } = useTooltip();

  return (
    <span
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen(false)}
    >
      {children}
    </span>
  );
}

export function TooltipContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { open, position, delay } = useTooltip();
  const id = useId();

  return (
    <span
      id={id}
      role="tooltip"
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2 py-1 text-xs",
        "bg-foreground text-background shadow-md",
        "opacity-0 scale-95 transition-all duration-150",
        open && "opacity-100 scale-100",
        positions[position],
        className
      )}
    >
      {children}
    </span>
  );
}

export function useTooltip() {
  const ctx = useContext(TooltipContext);
  if (!ctx)
    throw new Error("Tooltip components must be used within <Tooltip />");
  return ctx;
}
