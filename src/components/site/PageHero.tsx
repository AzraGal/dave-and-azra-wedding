import type { ReactNode } from "react"
import { Botanical } from "@/components/site/Botanical"
import { SmartLink } from "@/components/site/SmartLink"
import { cn } from "@/lib/utils"

const colors = {
  wine: "bg-wine",
  rust: "bg-rust",
  rose: "bg-rose",
  crimson: "bg-crimson",
  forest: "bg-forest",
}

export type HeroColor = keyof typeof colors

type PageHeroProps = {
  /** Background color. */
  color?: HeroColor
  title: ReactNode
  /** Illustration for the bottom-right corner. */
  image?: string
  /** Links to sections further down the page, shown under the title. */
  sections?: { label: string; href: string }[]
  /** Anything to show under the title. */
  children?: ReactNode
}

/** Full-screen opening section for inner pages. Home uses Hero. */
export function PageHero({ color = "wine", title, image, sections, children }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative flex h-screen flex-col items-center justify-center overflow-hidden px-40 text-center text-butter max-md:px-20 [@media(max-height:600px)]:max-sm:px-10 [@media(max-height:600px)]:pb-20",
        colors[color],
      )}
    >
      {image && (
        <Botanical
          src={image}
          corner="bottom-right"
          enter="bottom-right"
          duration={2}
          className="right-[-10%] bottom-[-10%] w-[50vw] max-md:h-[65vw] max-md:w-auto"
        />
      )}
      <div className="relative z-1 flex flex-col items-center">
        <h1
          className={cn(
            "text-[4rem] font-bold max-lg:text-[3rem] max-md:text-[2rem] [@media(max-height:600px)]:text-[2rem]",
            children && "mb-16",
          )}
        >
          {title}
        </h1>
        {sections && (
          <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 max-md:mt-8 [@media(max-height:600px)]:mt-6 max-md:gap-x-6">
            {sections.map((section) => (
              <SmartLink
                key={section.href}
                href={section.href}
                className="border-b border-butter/50 font-body text-[1.25rem] text-butter transition-colors duration-500 hover:border-butter max-md:text-[1.1rem]"
              >
                {section.label}
              </SmartLink>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
