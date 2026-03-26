import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]/30",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white shadow-[0_20px_45px_-24px_rgba(246,163,74,0.95)] hover:-translate-y-0.5 hover:bg-[#e58f35]",
        outline:
          "border border-primary/15 bg-white/85 text-slate-800 shadow-[0_14px_30px_-28px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:text-slate-900",
        ghost:
          "bg-white/70 text-primary shadow-[0_16px_32px_-30px_rgba(15,23,42,0.3)] hover:bg-primary hover:text-white",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        lg: "h-14 px-8 text-base",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
