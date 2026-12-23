import daisies from "@/assets/images/daisies.webp"
import flowers from "@/assets/images/flowers.webp"
import leaves1 from "@/assets/images/leaves-1.webp"
import leaves3 from "@/assets/images/leaves-3.webp"
import leaves4 from "@/assets/images/leaves-4.webp"
import { Botanical } from "@/components/site/Botanical"
import { PageHero } from "@/components/site/PageHero"
import { PeopleGrid } from "@/components/site/PeopleGrid"
import { Section } from "@/components/site/Section"
import { Script, Statement } from "@/components/site/typography"
import { brideAndGroom, bridesmaids, groomsmen, littleOnes, parents } from "@/content/wedding-party"

const sections = [
  { label: "Bride & Groom", href: "#bride-and-groom" },
  { label: "Parents", href: "#parents" },
  { label: "Groomsmen", href: "#groomsmen" },
  { label: "Bridesmaids", href: "#bridesmaids" },
  { label: "Flower Girls & Ring Bearer", href: "#little-ones" },
]

/** At least one screen tall. The padding keeps the photos clear of the nav bar and badges. */
const partySection = "box-border min-h-screen px-24! pt-10! pb-36! max-md:px-6! max-md:pt-24!"
const heading = "relative mb-14 max-md:mb-8"

export function WeddingParty() {
  return (
    <main>
      <PageHero
        color="rust"
        sections={sections}
        title={
          <>
            {/* The extra space keeps the swash of the P off the g. */}
            Wedding <Script className="sm:pl-[0.4em]">Party</Script>
          </>
        }
      />

      <Section id="bride-and-groom" className={partySection}>
        <Botanical src={leaves3} corner="top-right" className="h-[min(80vh,60vw)] max-lg:h-[45vw]" />
        <Statement className={heading}>
          The <Script>Bride</Script> & <Script>Groom</Script>
        </Statement>
        <PeopleGrid people={brideAndGroom} perRow={2} size="large" />
      </Section>

      <Section id="parents" tone="cream" className={partySection}>
        <Botanical src={leaves4} corner="bottom-left" className="h-[min(45vh,22vw)] max-lg:h-[25vw]" />
        <Statement className={heading}>
          Our <Script className="pl-[0.4em]">Parents</Script>
        </Statement>
        <PeopleGrid people={parents} perRow={4} />
      </Section>

      <Section id="groomsmen" className={partySection}>
        <Botanical src={leaves1} corner="top-left" className="h-[min(60vh,30vw)] max-lg:h-[20vw]" />
        <Statement className={heading}>
          The <Script>Groomsmen</Script>
        </Statement>
        <PeopleGrid people={groomsmen} />
      </Section>

      <Section id="bridesmaids" tone="cream" className={partySection}>
        <Botanical src={flowers} corner="top-right" className="h-[min(40vh,20vw)] max-lg:h-[18vw]" />
        <Statement className={heading}>
          The <Script>Bridesmaids</Script>
        </Statement>
        <PeopleGrid people={bridesmaids} />
      </Section>

      <Section id="little-ones" className={partySection}>
        <Statement className={heading}>
          Flower Girls & <Script>Ring Bearer</Script>
        </Statement>
        <PeopleGrid people={littleOnes} />
        <img src={daisies} alt="" className="mt-10 w-[min(24rem,45vh,70vw)] lg:max-xl:hidden" />
      </Section>
    </main>
  )
}
