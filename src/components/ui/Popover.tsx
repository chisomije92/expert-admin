"use client";

import { cn } from "@/src/lib/utils";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Side = "top" | "bottom" | "left" | "right";

interface PopoverContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  side: Side;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

export function Popover({
  children,
  defaultOpen = false,
  side = "bottom",
}: {
  children: ReactNode;
  defaultOpen?: boolean;
  side?: Side;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click / ESC
  useEffect(() => {
    function close(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }

    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);

    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <PopoverContext.Provider value={{ open, setOpen, side }}>
      <div ref={ref} className="relative inline-flex mt-2">
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = usePopover();

  return (
    <span onClick={() => setOpen(!open)} aria-haspopup="dialog">
      <span data-popover-open={open}>{children}</span>
    </span>
  );
}

export function PopoverContent({
  children,
  side,
  className,
}: {
  children: ReactNode;
  side?: Side;
  className?: string;
}) {
  const { open, side: ctxSide } = usePopover();
  if (!open) return null;

  const s = side ?? ctxSide;

  const positions: Record<Side, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full -left-20 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div
      role="dialog"
      className={cn("absolute z-50 min-w-max", positions[s], className)}
    >
      {children}
    </div>
  );
}

export function usePopover() {
  const ctx = useContext(PopoverContext);
  if (!ctx)
    throw new Error("Popover components must be used within <Popover />");
  return ctx;
}
