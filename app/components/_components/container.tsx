import React from "react";
import { cn } from "@/utils";

const ComponentsContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn("max-w-2xl", className)} {...props} />;
});
ComponentsContainer.displayName = "ComponentsContainer";

export default ComponentsContainer;
