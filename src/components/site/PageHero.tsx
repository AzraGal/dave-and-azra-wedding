import type { ReactNode } from "react"
import { Botanical } from "@/components/site/Botanical"
import { cn } from "@/lib/utils"

type PageHeroProps = {
  title: ReactNode
  /** Illustration for the bottom-right corner. */
  image?: string
  /** Anything to show under the title. */
  children?: ReactNode
}

/** Full-screen opening section for inner pages. Home uses Hero. */
export function PageHero({ title, image, children }: PageHeroProps) {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center overflow-hidden bg-wine px-40 text-center text-butter max-md:px-20">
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
            "text-[4rem] font-bold max-lg:text-[3rem] max-md:text-[2rem]",
            children && "mb-16",
          )}
        >
          {title}
        </h1>
        {children}
      </div>
    </section>
  )
}
