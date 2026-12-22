import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

const tones = {
  white: "bg-white px-48",
  cream: "bg-cream px-40",
}

type SectionProps = ComponentProps<"section"> & { tone?: keyof typeof tones }

/** A tall, centred band of the page. Alternate tones to separate topics. */
export function Section({ tone = "white", className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "relative z-2 box-content flex min-h-[90vh] flex-col items-center justify-center overflow-hidden py-48 text-center",
        tones[tone],
        "max-lg:p-32 max-md:p-20",
        className,
      )}
      {...props}
    />
  )
}

/** Centred column inside a Section. Sits above any Botanical images. */
export function Stack({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("relative flex flex-col items-center justify-center", className)} {...props} />
}
