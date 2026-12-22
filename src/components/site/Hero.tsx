import { ChevronDown } from "lucide-react"
import type { ReactNode } from "react"

type HeroProps = {
  title: string
  subtitle: string
  detail: string
  /** Section id the arrow scrolls to. */
  scrollTo: string
  /** Botanical images placed behind the text. */
  children?: ReactNode
}

export function Hero({ title, subtitle, detail, scrollTo, children }: HeroProps) {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center overflow-hidden bg-wine text-center text-butter">
      {children}
      {/* gap-4 spaces the three lines; the h1 margin leaves room for the tails of the script font. */}
      <div className="relative z-2 flex animate-focus-in flex-col items-center gap-4 p-5 [animation-duration:2s]">
        <h1 className="mb-[0.3em] text-end font-script text-[5rem] leading-[1.05] font-bold tracking-[0.5px] max-xl:text-[4rem] max-lg:text-[2.5rem] max-sm:text-[2rem]">
          {title}
        </h1>
        <h2 className="font-display text-[2.5rem] font-bold uppercase">{subtitle}</h2>
        <p className="text-[2rem] uppercase">{detail}</p>
      </div>
      <a
        href={`#${scrollTo}`}
        aria-label="Scroll down"
        className="absolute bottom-8 animate-focus-in text-sage [animation-duration:4s] max-sm:hidden"
      >
        <ChevronDown className="size-8 opacity-30" strokeWidth={3} />
      </a>
    </section>
  )
}
