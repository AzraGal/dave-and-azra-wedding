import type { ComponentProps } from "react"
import { SmartLink } from "@/components/site/SmartLink"
import { cn } from "@/lib/utils"

export function Heading({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("my-[0.83em] font-display text-[2.5rem] font-bold", className)} {...props} />
}

const statementSizes = {
  big: "text-[4rem] max-lg:text-[3rem] max-md:text-[2rem]",
  huge: "text-[5rem] max-md:text-[2rem]",
}

/** The large sentence that anchors a section. */
export function Statement({
  size = "big",
  className,
  ...props
}: ComponentProps<"p"> & { size?: keyof typeof statementSizes }) {
  return <p className={cn(statementSizes[size], className)} {...props} />
}

export function Subtext({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-[1.5rem]", className)} {...props} />
}

/** Bold italic emphasis for a word or two. */
export function Accent({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("font-bold italic", className)} {...props} />
}

/** A word in the handwritten font, sized to match the heading around it. */
export function Script({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("inline-block px-[0.15em] font-script text-[1.3em] leading-[1.6] font-bold", className)}
      {...props}
    />
  )
}

/** Link used inside a Statement. */
export function AccentLink({ className, ...props }: ComponentProps<typeof SmartLink>) {
  return (
    <SmartLink
      className={cn(
        "relative inline-block font-bold text-moss italic underline transition-all duration-500 ease-in-out hover:text-wine",
        className,
      )}
      {...props}
    />
  )
}

/** Small underlined link, e.g. "Open in Maps". */
export function DetailLink({ className, ...props }: ComponentProps<typeof SmartLink>) {
  return (
    <SmartLink
      className={cn(
        "border-b border-sage font-detail text-[1rem] text-sage transition-all duration-1000 ease-in-out hover:text-wine",
        className,
      )}
      {...props}
    />
  )
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("mt-20 mb-8 w-1/4 border-b-[1.5px] border-moss", className)} />
}
