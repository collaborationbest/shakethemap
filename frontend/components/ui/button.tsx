import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "hover:-translate-y-1 inline-flex items-center justify-center whitespace-nowrap rounded-[16px] font-medium text-sm ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "gap-2 border-2 border-white bg-[#FFED00] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        secondary:
          "gap-2 border-2 border-[#FFED00] bg-[#FFFFFF] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        tertiary:
          "gap-2 border-2 border-[#000000] bg-[#FFFFFF] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        quaternary:
          "gap-2 border-2 border-[#FFFFFF] bg-[#EFEFEF] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        outline:
          "gap-2 border-2 border-gray-300 bg-transparent font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal hover:bg-gray-50",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        yellowBlack:
          "gap-2 border-2 border-[#000000] bg-[#FFED00] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        blackWhite:
          "gap-2 border-2 border-[#FFFFFF] bg-[#000000] font-bold font-custom text-[16px] text-white leading-[19px] tracking-normal",
        floatingWhite:
          "cursor-pointer gap-2 border-2 border-[#FFFFFF] bg-[#FFFFFF] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
        ctaBlue:
          "gap-2 border-2 border-[#257BA6] bg-[#257BA6] font-bold font-custom text-[16px] text-white leading-[19px] tracking-normal",
        ctaOrange:
          "gap-2 border-2 border-[#EAB245] bg-[#EAB245] font-bold font-custom text-[16px] text-white leading-[19px] tracking-normal",
        ctaWhite:
          "gap-2 border-2 border-[#FFFFFF] bg-[#FFFFFF] font-bold font-custom text-[16px] text-black leading-[19px] tracking-normal",
      },
      size: {
        default:
          "h-[44px] px-[16px] py-[8px] md:h-[56px] md:px-[24px] md:py-[10px]",
        sm: "h-8 px-2 text-xs md:h-9 md:px-3",
        lg: "h-10 px-6 md:h-11 md:px-8",
        icon: "h-8 w-8 md:h-10 md:w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        suppressHydrationWarning
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
