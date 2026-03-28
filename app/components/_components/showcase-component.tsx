"use client";

import { HTMLAttributes, useState } from "react";
import ScrollArea from "@/void-ui/scroll-area";
import { cn } from "@/utils";

type ComponentShowcaseProps = HTMLAttributes<HTMLDivElement>;

export default function ComponentShowcase({
  children,
  ...props
}: ComponentShowcaseProps) {
  return <section {...props}>{children}</section>;
}

export function ComponentShowcaseSpecimen({
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="p-20 px-32 border" {...props}>
      {children}
    </div>
  );
}

export function ComponentShowcaseCodeBlock({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <footer className={className} {...props}>
      <ScrollArea
        className={cn("h-auto max-h-[200px] overflow-hidden", {
          "max-h-[720px] overflow-auto": isExpanded,
        })}
      >
        {children}
      </ScrollArea>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 border"
      >
        {isExpanded ? "Collapse" : "Expand"} code
      </button>
    </footer>
  );
}
