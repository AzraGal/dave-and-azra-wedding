import bird from "@/assets/images/bird.webp"
import blossom from "@/assets/images/blossom.webp"
import church from "@/assets/images/church.webp"
import couple from "@/assets/images/couple.webp"
import daisies from "@/assets/images/daisies.webp"
import flowers from "@/assets/images/flowers.webp"
import leaves1 from "@/assets/images/leaves-1.webp"
import leaves2 from "@/assets/images/leaves-2.webp"
import leaves3 from "@/assets/images/leaves-3.webp"
import leaves4 from "@/assets/images/leaves-4.webp"
import { Botanical } from "@/components/site/Botanical"
import { Hero } from "@/components/site/Hero"
import { RsvpBadge } from "@/components/site/RsvpBadge"
import { Section, Stack } from "@/components/site/Section"
import { Accent, AccentLink, Divider, Statement, Subtext } from "@/components/site/typography"
import { VenueCard } from "@/components/site/VenueCard"
import { pages } from "@/content/pages"
import { wedding } from "@/content/wedding"

export function Home() {
  return (
    <>
      <RsvpBadge href={pages.rsvp.path} />
      <main>
        <Hero
          title={wedding.couple}
          subtitle="Are getting married"
          detail={`${wedding.date} | ${wedding.city}`}
          scrollTo="welcome"
        >
          <Botanical
            src={couple}
            alt="Dave and Azra"
            corner="top-left"
            enter="left"
            duration={2.5}
            className="z-1 h-screen max-sm:h-[35vw]"
          />
          <Botanical
            src={flowers}
            corner="top-right"
            enter="top-right"
            duration={3.5}
            className="z-1 h-[45vh] max-lg:h-[40vh] max-sm:h-[40vw]"
          />
        </Hero>

        {/* Below 1200px the church sits under the text instead of beside it. */}
        <Section id="welcome" className="max-xl:pb-[calc(min(60vw,554px)+2rem)]!">
          <Botanical src={church} corner="bottom-left" className="w-[554px] max-xl:w-[min(60vw,554px)]" />
          <VenueCard {...wedding.venues.ceremony} />
          <VenueCard {...wedding.venues.reception} align="end" />
        </Section>

        <Section tone="cream">
          <Botanical src={leaves1} corner="top-left" className="h-[80vh] max-md:h-[40vw]" />
          <Botanical src={leaves3} corner="top-right" className="h-screen max-md:h-[60vw]" />
          <Botanical src={leaves4} corner="bottom-left" className="h-[60vh] max-md:h-[50vw]" />
          <Botanical src={leaves2} corner="bottom-right" className="h-[40vh] max-md:h-[25vw]" />
          <Statement>
            The road to get to the <Accent>cascina</Accent> is a bit funky so be prepared.
          </Statement>
          <iframe
            src={wedding.videoUrl}
            title="Video of the road to the venue"
            className="mt-12 aspect-[1100/620] w-[min(1100px,100vw-2rem)] shrink-0 shadow-leaf-lg max-md:relative"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </Section>

        <Section>
          <Stack>
            <Statement>
              We are planning to <Accent>camp</Accent> the night of the wedding but if you don't feel comfortable, feel
              free to look at some of <AccentLink href={pages.location.path}>our suggestions</AccentLink>.
            </Statement>
            <Divider />
            <Subtext>If you are in Stockholm and want us to bring your tent, let us know.</Subtext>
          </Stack>
        </Section>

        <Section tone="cream">
          <Stack>
            <img src={daisies} alt="" className="mb-20 w-[40vw] max-w-none" />
            <Statement size="huge">
              We hope you’ll join us on this special day.{" "}
              <AccentLink href={wedding.rsvpFormUrl}>Let us know</AccentLink>.
            </Statement>
            <Divider />
            <Subtext>Please, fill in the form before {wedding.rsvpDeadline}.</Subtext>
          </Stack>
        </Section>

        <Section className="z-3 h-screen py-0">
          <Botanical src={blossom} corner="bottom-left" className="-bottom-[5%] h-[40vw] max-sm:hidden" />
          <Botanical src={bird} corner="bottom-right" className="-bottom-[5%] h-1/2 max-sm:h-[70vw]" />
          <Statement>
            Your presence is <Accent>the most important gift</Accent> but if you wish you can contribute to our{" "}
            <AccentLink href={pages.honeymoon.path}>honeymoon</AccentLink>.
          </Statement>
        </Section>
      </main>
    </>
  )
}
