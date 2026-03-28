"use client";

import { cn } from "@/utils";
import ScrollArea from "@/void-ui/scroll-area";
import { HTMLAttributes, useState } from "react";

export default function ShowcaseCode({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <section className={cn("relative", className)} {...props}>
      <ScrollArea
        className={cn("h-auto max-h-[100px] overflow-hidden", {
          "max-h-[720px] overflow-auto": isExpanded,
        })}
      >
        {children}
      </ScrollArea>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "h-6 text-xs border absolute left-1/2 -translate-x-1/2 bg-white bottom-[40px] rounded-md px-2",
          {
            "bottom-4": isExpanded,
          }
        )}
      >
        {isExpanded ? "Collapse" : "Expand"} code
      </button>
    </section>
  );
}
