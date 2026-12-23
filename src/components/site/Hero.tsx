import type { ReactNode } from "react"
import { type Photo, PhotoHero } from "@/components/site/PhotoHero"

type HeroProps = {
  photo: Photo
  title: string
  subtitle: string
  detail: string
  /** Botanical images placed behind the text and over the photo. */
  children?: ReactNode
}

/** Home's opening screen. */
export function Hero({ photo, title, subtitle, detail, children }: HeroProps) {
  return (
    <PhotoHero photo={photo} decoration={children}>
      {/* On small screens the vw sizes scale each line with the screen, so it stays on one line. */}
      {/* gap-4 spaces the three lines; the h1 margin leaves room for the tails of the script font. */}
      <div className="flex animate-focus-in flex-col items-center gap-4 p-5 whitespace-nowrap max-sm:gap-2 [animation-duration:2s]">
        <h1 className="mb-[0.8em] text-end font-script text-[5rem] leading-[1.05] font-bold tracking-[0.5px] max-xl:text-[4rem] max-lg:text-[min(12vw,16vh,5.5rem)]">
          {title}
        </h1>
        <div>
          <h2 className="font-display text-[2.5rem] font-bold uppercase max-xl:text-[2.25rem] max-lg:text-[min(5.5vw,8vh,2.5rem)]">{subtitle}</h2>
          <p className="text-[2rem] uppercase max-xl:text-[1.75rem] max-lg:text-[min(4.5vw,6.5vh,2rem)]">{detail}</p>
        </div>
      </div>
    </PhotoHero>
  )
}
