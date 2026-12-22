import iconFood from "@/assets/images/icon-food.webp"
import iconWine from "@/assets/images/icon-wine.webp"
import parrots from "@/assets/images/parrots.webp"
import { PageHero } from "@/components/site/PageHero"
import { PageNav } from "@/components/site/PageNav"
import { Section, Stack } from "@/components/site/Section"
import { StayCard } from "@/components/site/StayCard"
import { Accent, AccentLink, Divider, Statement, Subtext } from "@/components/site/typography"
import { wedding } from "@/content/wedding"

const menu = [
  { label: "Get there", href: "#location" },
  { label: "Sleep", href: "#accommodations" },
  { label: "Eat & Drink", href: "#drink" },
]

export function Location() {
  return (
    <>
      <PageNav items={menu} />
      <main>
        <PageHero
          image={parrots}
          title={
            <>
              Some suggestions on where to <Accent>stay</Accent>, how to get <Accent>there</Accent>, and what to{" "}
              <Accent>eat</Accent> and <Accent>drink</Accent>
            </>
          }
        />

        <Section id="location">
          <Stack>
            <Statement>
              The days before the wedding we will stay in{" "}
              <AccentLink href="https://goo.gl/maps/">Montereale</AccentLink>. <br />
              If you want to join us earlier we will organise an <em>aperitivo</em> on Friday.
            </Statement>
            <Divider />
            <Subtext>
              To get there you can take a plane to either Milano Malpensa, Torino Caselle, or Genova. <br />
              The drive from the airport is around one hour and a half. <br />
              Look here for{" "}
              <AccentLink href="https://booking.com/" className="inline">
                a list of B&B near Montereale
              </AccentLink>
              .
            </Subtext>
          </Stack>
        </Section>

        <Section id="accommodations" tone="cream">
          <Statement className="mb-12">Some suggestions nearby the wedding location</Statement>
          <div className="flex w-full items-center max-md:flex-col max-md:gap-32">
            {wedding.stays.map((stay) => (
              <StayCard key={stay.name} {...stay} />
            ))}
          </div>
        </Section>

        <Section id="drink">
          <Statement>
            Red wine and Italian food.
            <br /> What else do you want?
          </Statement>
          <Divider />
          <Subtext>
            <img src={iconWine} alt="" className="inline w-[25px] align-baseline" /> Barbera, Barolo, Barbaresco,
            Nebbiolo. <br />
            <img src={iconFood} alt="" className="inline w-[25px] align-baseline" /> Battuta di Fassone, Torta verde,
            Focaccia, Farinata.
          </Subtext>
        </Section>
      </main>
    </>
  )
}
