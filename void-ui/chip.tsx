import React from "react";

type ChipProps = React.HTMLAttributes<HTMLDivElement>;

const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ ...props }, ref) => {
    return (
      <div
        className="items-center px-2 py-1 bg-slate-200 text-xs"
        ref={ref}
        {...props}
      />
    );
  }
);
Chip.displayName = "Chip";

export default Chip;
