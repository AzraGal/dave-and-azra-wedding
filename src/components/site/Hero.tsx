import { ChevronDown } from "lucide-react"
import type { ReactNode } from "react"

type HeroProps = {
  photo: { src: string; alt: string }
  title: string
  subtitle: string
  detail: string
  /** Section id the arrow scrolls to. */
  scrollTo: string
  /** Botanical images placed behind the text and over the photo. */
  children?: ReactNode
}

/**
 * Home's opening screen. On wide screens the photo sits on the left and the text is centred in the
 * space beside it. At 992px and below the photo fills the screen, tinted wine, with the text on top.
 */
export function Hero({ photo, title, subtitle, detail, scrollTo, children }: HeroProps) {
  return (
    <section className="relative flex h-screen overflow-hidden bg-wine text-center text-butter">
      {/* The width keeps the whole 2:3 photo visible until it would pass 45% of the screen. */}
      <img
        src={photo.src}
        alt={photo.alt}
        className="h-full w-[min(66.67vh,45vw)] max-w-none shrink-0 animate-enter-left object-cover object-[50%_20%] [animation-duration:2.5s] max-lg:absolute max-lg:inset-0 max-lg:w-full"
      />
      {/* Wine tint over the photo. A higher number shows less of the photo. */}
      <div aria-hidden className="absolute inset-0 bg-wine/70 lg:hidden" />
      {children}
      {/* On small screens pb sets how far the text sits from the bottom, clear of the faces. */}
      <div className="relative z-2 flex min-w-0 flex-1 flex-col items-center justify-center max-lg:justify-end max-lg:pb-[22vh] max-lg:landscape:pb-14">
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
        <a
          href={`#${scrollTo}`}
          onClick={(event) => {
            // Scroll without adding #section to the address, or a reload would skip the hero.
            event.preventDefault()
            document.getElementById(scrollTo)?.scrollIntoView()
          }}
          aria-label="Scroll down"
          className="absolute bottom-8 animate-focus-in text-sage [animation-duration:4s] max-sm:hidden"
        >
          <ChevronDown className="size-8 opacity-30" strokeWidth={3} />
        </a>
      </div>
    </section>
  )
}
