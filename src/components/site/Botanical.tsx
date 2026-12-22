import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

const corners = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "bottom-right": "bottom-0 right-0",
}

const entrances = {
  left: "animate-enter-left",
  "top-right": "animate-enter-top-right",
  "bottom-right": "animate-enter-bottom-right",
}

type BotanicalProps = {
  src: string
  corner: keyof typeof corners
  /** Direction the image slides in from. Leave out for no animation. */
  enter?: keyof typeof entrances
  /** Animation length in seconds. */
  duration?: number
  /** Set the size here, e.g. "h-[45vh] max-sm:h-[40vw]". */
  className?: string
  alt?: string
}

/** An illustration or photo pinned to a corner of the nearest Section or Hero. */
export function Botanical({ src, corner, enter, duration, className, alt = "" }: BotanicalProps) {
  const style: CSSProperties | undefined = duration ? { animationDuration: `${duration}s` } : undefined
  return (
    <img
      src={src}
      alt={alt}
      style={style}
      className={cn("pointer-events-none absolute max-w-none", corners[corner], enter && entrances[enter], className)}
    />
  )
}
