import hummingbirds from "@/assets/images/hummingbirds.webp"
import { PageHero } from "@/components/site/PageHero"
import { Script } from "@/components/site/typography"

export function Registry() {
  return (
    <main>
      <PageHero
        color="crimson"
        image={hummingbirds}
        title={
          <>
            Our <Script>Registry</Script>
          </>
        }
      >
        <p className="text-[1.5rem]">More to come soon.</p>
      </PageHero>
    </main>
  )
}
