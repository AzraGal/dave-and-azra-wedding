import type { ReactNode } from "react"
import { type HeroColor, PageHero } from "@/components/site/PageHero"

/** Stand-in for pages that are in the nav but not written yet. */
export function ComingSoon({ title, color }: { title: ReactNode; color: HeroColor }) {
  return (
    <main>
      <PageHero color={color} title={title}>
        <p className="text-[1.5rem]">More to come soon.</p>
      </PageHero>
    </main>
  )
}
