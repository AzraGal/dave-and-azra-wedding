import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export type Photo = { src: string; alt: string }

type PhotoHeroProps = {
  photo: Photo
  /** Which part of the photo to keep when it is cropped, e.g. "object-bottom". */
  photoClassName?: string
  /** On small screens, where the text sits over the photo. Pick the end away from the people. */
  textAt?: "top" | "bottom"
  /** Botanical images placed behind the text and over the photo. */
  decoration?: ReactNode
  children: ReactNode
}

/**
 * A full-screen opening section with a photo. On wide screens the photo sits on the left and the text is
 * centred in the space beside it. At 992px and below the photo fills the screen, tinted wine, with the
 * text on top.
 */
export function PhotoHero({ photo, photoClassName, textAt = "bottom", decoration, children }: PhotoHeroProps) {
  return (
    <section className="relative flex h-screen overflow-hidden bg-wine text-center text-butter">
      {/* The width keeps the whole 2:3 photo visible until it would pass 45% of the screen. */}
      <img
        src={photo.src}
        alt={photo.alt}
        className={cn(
          "h-full w-[min(66.67vh,45vw)] max-w-none shrink-0 animate-enter-left object-cover object-[50%_20%] [animation-duration:2.5s] max-lg:absolute max-lg:inset-0 max-lg:w-full",
          photoClassName,
        )}
      />
      {/* Wine tint over the photo. A higher number shows less of the photo. */}
      <div aria-hidden className="absolute inset-0 bg-wine/70 lg:hidden" />
      {decoration}
      {/* On small screens the padding sets how far the text sits from that end of the screen. */}
      <div
        className={cn(
          "relative z-2 flex min-w-0 flex-1 flex-col items-center justify-center",
          textAt === "bottom"
            ? "max-lg:justify-end max-lg:pb-[22vh] max-lg:landscape:pb-[28vh]"
            : "max-lg:justify-start max-lg:pt-[20vh] max-lg:landscape:pt-[12vh]",
        )}
      >
        {children}
      </div>
    </section>
  )
}
