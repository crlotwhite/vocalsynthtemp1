import type { ButtonHTMLAttributes } from "react";
import { cn } from "./utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition",
        variant === "primary" &&
          "bg-accent text-slate-950 hover:bg-emerald-400",
        variant === "secondary" &&
          "bg-slate-800 text-slate-100 hover:bg-slate-700",
        variant === "ghost" &&
          "bg-transparent text-slate-300 hover:bg-slate-800",
        className
      )}
      {...props}
    />
  );
}
