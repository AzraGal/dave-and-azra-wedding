import church from "@/assets/images/church.webp"
import leaves1 from "@/assets/images/leaves-1.webp"
import leaves2 from "@/assets/images/leaves-2.webp"
import leaves3 from "@/assets/images/leaves-3.webp"
import leaves4 from "@/assets/images/leaves-4.webp"
import parrots from "@/assets/images/parrots.webp"
import { Botanical } from "@/components/site/Botanical"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { StayCard } from "@/components/site/StayCard"
import { Heading, Script, Statement, Subtext } from "@/components/site/typography"
import { VenueCard } from "@/components/site/VenueCard"
import { wedding } from "@/content/wedding"
import { cn } from "@/lib/utils"

/** Exactly one screen tall when the content fits, so the links above land with it centred. */
const oneScreen = "box-border min-h-screen lg:py-28"

const sections = [
  { label: "Church", href: "#church" },
  { label: "Reception", href: "#reception" },
  { label: "Directions", href: "#directions" },
  { label: "Hotels", href: "#hotels" },
]

export function Logistics() {
  return (
    <main>
      <PageHero
        color="forest"
        image={parrots}
        sections={sections}
        title={
          <>
            Wedding <Script className="max-sm:mt-[0.3em]">Logistics</Script>
          </>
        }
      />

      {/* Below 1200px the church sits under the text instead of beside it. */}
      <Section id="church" className={cn(oneScreen, "max-xl:pb-[calc(min(60vw,554px)+2rem)]!")}>
        <Botanical src={church} corner="bottom-left" className="w-[min(30vw,554px)] max-xl:w-[min(60vw,554px)]" />
        <VenueCard {...wedding.venues.ceremony} />
      </Section>

      <Section id="reception" tone="cream" className={oneScreen}>
        <Botanical src={leaves1} corner="top-left" className="h-[80vh] max-xl:h-[40vw]" />
        <Botanical src={leaves3} corner="top-right" className="h-screen max-xl:h-[60vw]" />
        <Botanical src={leaves4} corner="bottom-left" className="h-[60vh] max-xl:h-[50vw]" />
        <Botanical src={leaves2} corner="bottom-right" className="h-[40vh] max-xl:h-[25vw]" />
        <VenueCard {...wedding.venues.reception} />
      </Section>

      <Section id="directions" className={cn(oneScreen, "lg:px-24")}>
        <Statement className="mb-12">
          Getting <Script>there</Script>
        </Statement>
        <div className="grid w-full grid-cols-3 gap-12 max-lg:grid-cols-1">
          {wedding.directions.map(({ title, text }) => (
            <div key={title}>
              <Heading>{title}</Heading>
              <Subtext>{text}</Subtext>
            </div>
          ))}
        </div>
      </Section>

      <Section id="hotels" tone="cream" className={oneScreen}>
        <Statement className="mb-12">
          Where to <Script>stay</Script>
        </Statement>
        <div className="flex w-full items-center max-md:flex-col max-md:gap-32">
          {wedding.stays.map((stay) => (
            <StayCard key={stay.name} {...stay} />
          ))}
        </div>
      </Section>
    </main>
  )
}
