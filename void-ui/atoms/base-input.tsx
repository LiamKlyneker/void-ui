import * as React from "react";
import { cn } from "@/utils";
import { cva, VariantProps } from "class-variance-authority";

type BaseInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> &
  VariantProps<typeof baseInputVariants>;

const BaseInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <input
        className={cn(baseInputVariants({ size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
BaseInput.displayName = "BaseInput";

const baseInputVariants = cva(
  [
    "border-2 border-gray-300 p-2",
    "focus:g-ring-0 disabled:g-bg-off-white disabled:g-text-grey-400",
  ],
  {
    variants: {
      size: {
        sm: "sm h-10",
        md: "md h-12",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export default BaseInput;
