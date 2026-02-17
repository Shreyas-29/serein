import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import gsap from "gsap"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border-0 font-sans text-[10px] font-medium uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 overflow-hidden",
  {
    variants: {
      variant: {
        default: "relative bg-coffee text-sand hover:text-coffee transition-colors isolate",
        destructive: "bg-destructive/10 text-destructive border border-destructive/40 hover:bg-destructive/20",
        outline: "bg-transparent text-foreground border border-border hover:bg-muted",
        secondary: "bg-secondary text-foreground border border-border hover:bg-accent",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        white: "bg-white text-[var(--coffee)] hover:bg-[var(--coffee)] hover:text-[var(--sand)]",
        liquid: "relative bg-transparent text-(--coffee) border border-[#2f2303] hover:text-(--sand) transition-colors isolate",
      },
      size: {
        default: "h-9 px-4",
        xs: "h-7 px-3 text-[9px] tracking-[0.1em]",
        sm: "h-8 px-3",
        lg: "h-10 px-6",
        icon: "size-9",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }
>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot.Root : "button"
  const internalRef = React.useRef<HTMLButtonElement>(null)
  const blobRef = React.useRef<HTMLSpanElement>(null)

  React.useImperativeHandle(ref, () => internalRef.current as HTMLButtonElement)

  const isLiquid = variant === "liquid" || variant === "default"

  React.useEffect(() => {
    if (isLiquid && blobRef.current && internalRef.current) {
      const button = internalRef.current
      const blob = blobRef.current

      gsap.set(blob, {
        xPercent: -115,
        scale: 1,
      })

      const handleMouseEnter = () => {
        gsap.to(blob, {
          xPercent: 0,
          duration: 0.6,
          ease: "none",
        })
      }

      const handleMouseLeave = () => {
        gsap.to(blob, {
          xPercent: -115,
          duration: 0.8,
          ease: "power4.out",
        })
      }

      button.addEventListener("mouseenter", handleMouseEnter)
      button.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        button.removeEventListener("mouseenter", handleMouseEnter)
        button.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [variant, isLiquid])

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      ref={internalRef}
      {...props}
    >
      {isLiquid && (
        <span
          ref={blobRef}
          className={cn(
            "absolute left-0 top-1/2 -translate-y-1/2 w-[180%] h-[400%] z-0 rounded-[100%]",
            variant === "default" ? "bg-gold" : "bg-coffee"
          )}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {props.children}
      </span>
    </Comp>
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
