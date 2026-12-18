import React from "react";
import { cn } from "@/lib/utils";

export function AnimatedBorderDiv({
  borderRadius = "1.75rem",
  children,
  containerClassName,
  borderClassName,
  duration = 5000,
  className,
  ...otherProps
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-transparent p-px",
        containerClassName
      )}
      style={{ borderRadius }}
      {...otherProps}
    >
      {/* Pure CSS rotating gradient border (zero JS / zero rAF) */}
      <div
        aria-hidden="true"
        className={cn("animated-border-ring absolute inset-0", borderClassName)}
        style={{
          borderRadius,
          "--border-duration": `${duration}ms`,
        }}
      />

      {/* Actual content */}
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center border border-slate-800/80 bg-[#14110f]/95 text-white",
          className
        )}
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {children}
      </div>
    </div>
  );
}
