import { cn } from "@/src/lib/utils";
import { forwardRef } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost"
  | "dark"
  | "custom"
  | "outline";
type Size = "icon" | "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
}

const base =
  "hover:cursor-pointer inline-flex items-center justify-center gap-2 rounded-md font-medium transition focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-green-700 text-white hover:bg-primary-green-800 focus-visible:ring-primary-green-500",

  secondary:
    "bg-primary-green-300 text-primary-green-700 hover:bg-primary-green-500/20 focus-visible:ring-primary-green-500",

  dark: "bg-primary-gray-900  text-white",

  danger:
    "bg-error-500 text-white hover:brightness-90 focus-visible:ring-error-500",

  ghost:
    "bg-transparent text-primary-green-700 hover:bg-primary-green-500/10 focus-visible:ring-primary-green-500",

  outline: "bg-white border border-primary-gray-300 rounded-full text-black",

  custom: "",
};

const sizes: Record<Size, string> = {
  icon: "h-8 w-8 p-0",
  sm: "h-8 px-2 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
