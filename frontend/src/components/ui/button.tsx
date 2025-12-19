import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-black uppercase tracking-[0.1em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95",
  {
    variants: {
      variant: {
        // Brand Primary - Teal (#3CBFD9)
        default:
          "bg-teal-500 text-white shadow-xl shadow-teal-500/20 hover:bg-teal-400 hover:shadow-teal-500/30 border border-teal-400/20",
        // Brand Secondary - Coral (#FF6A3C)
        coral:
          "bg-coral-500 text-white shadow-xl shadow-coral-500/20 hover:bg-coral-400 hover:shadow-coral-500/30 border border-coral-400/20",
        // Outlined - Teal border
        outline:
          "border-2 border-teal-500 bg-transparent text-teal-500 hover:bg-teal-500 hover:text-white",
        // Outlined Coral
        "outline-coral":
          "border-2 border-coral-500 bg-transparent text-coral-500 hover:bg-coral-500 hover:text-white",
        // Secondary - Subtle
        secondary:
          "bg-white text-navy-900 border border-slate-200 hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:border-white/10 dark:hover:bg-white/20 backdrop-blur-md",
        // Ghost
        ghost: "hover:bg-navy-900/5 hover:text-navy-900 dark:hover:bg-white/10 dark:hover:text-white",
        // Link - Cobalt (#0072F5)
        link: "text-cobalt-500 underline-offset-4 hover:underline p-0 h-auto font-bold tracking-normal normal-case",
        // Destructive
        destructive:
          "bg-red-500 text-white shadow-sm hover:bg-red-600",
      },
      size: {
        default: "h-12 px-8 py-3",
        sm: "h-9 rounded-full px-4 text-xs",
        lg: "h-14 rounded-full px-10 text-base",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
