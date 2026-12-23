import bird from "@/assets/images/bird.webp"
import blossom from "@/assets/images/blossom.webp"
import { Botanical } from "@/components/site/Botanical"
import { PageHero } from "@/components/site/PageHero"
import { PhotoCarousel } from "@/components/site/PhotoCarousel"
import { Section } from "@/components/site/Section"
import { StoryText } from "@/components/site/StoryText"
import { Script, Statement } from "@/components/site/typography"
import { stories, storyPhotos } from "@/content/story"

const sections = [
  { label: "Dave's Version", href: "#dave" },
  { label: "Azra's Version", href: "#azra" },
  { label: "Photos", href: "#photos" },
]

/** At least one screen tall. Below 1200px the flowers sit under the text, so it leaves room for them. */
const storySection = "box-border min-h-screen px-24! py-28! max-xl:pb-[calc(min(45vw,40vh)+4rem)]! max-md:px-8!"

export function Story() {
  return (
    <main>
      <PageHero
        color="rose"
        sections={sections}
        title={
          <>
            Our <Script>Story</Script>
          </>
        }
      />

      <Section id="dave" className={storySection}>
        <Botanical src={blossom} corner="bottom-left" className="w-[min(26vw,26rem)] max-xl:h-[min(45vw,40vh)] max-xl:w-auto" />
        <StoryText
          title={
            <>
              Dave's <Script>Version</Script>
            </>
          }
          paragraphs={stories.dave}
        />
      </Section>

      <Section id="azra" tone="cream" className={storySection}>
        <Botanical src={bird} corner="bottom-right" className="w-[min(26vw,26rem)] max-xl:h-[min(45vw,40vh)] max-xl:w-auto" />
        <StoryText
          title={
            <>
              Azra's <Script>Version</Script>
            </>
          }
          paragraphs={stories.azra}
        />
      </Section>

      {/* The padding keeps the photos clear of the nav bar and badges. */}
      <Section id="photos" className="box-border min-h-screen px-28! pt-10! pb-36! max-md:px-8! max-md:pt-24!">
        <Statement className="mb-8 max-md:mb-6">
          Some of our <Script>favorites</Script>
        </Statement>
        <PhotoCarousel photos={storyPhotos} label="Photos of Dave and Azra" />
      </Section>
    </main>
  )
}
