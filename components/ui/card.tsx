import type { HTMLAttributes } from "react";
import { cn } from "./utils";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-panelBorder bg-surface p-4 shadow-sm",
        className
      )}
      {...props}
    />
  );
}
