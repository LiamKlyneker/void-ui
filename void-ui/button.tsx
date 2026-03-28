import React from "react";
import { cn } from "@/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, VariantProps } from "class-variance-authority";

type ButtonProps = React.HTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
} & VariantProps<typeof buttonVariants>;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;

const buttonVariants = cva(["grid place-content-center w-fit"], {
  variants: {
    variant: {
      primary: "bg-black text-white",
      secondary: "bg-white text-black",
    },
    size: {
      md: "py-2 px-6 h-10",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
