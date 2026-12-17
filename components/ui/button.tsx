import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Pill-shaped primary button from BRAND.md: Steel Azure with Off White text.
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full px-[26px] py-[13px] text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure",
  {
    variants: {
      variant: {
        default: "bg-azure text-paper hover:bg-azure-hover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}

export { buttonVariants };
