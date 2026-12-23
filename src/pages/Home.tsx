import couple from "@/assets/images/couple.webp"
import flowers from "@/assets/images/flowers.webp"
import { Botanical } from "@/components/site/Botanical"
import { Hero } from "@/components/site/Hero"
import { wedding } from "@/content/wedding"

export function Home() {
  return (
    <main>
      <Hero
        photo={{ src: couple, alt: "Dave and Azra" }}
        title={wedding.couple}
        subtitle="Are getting married"
        detail={`${wedding.date} | ${wedding.city}`}
      >
        <Botanical
          src={flowers}
          corner="top-right"
          enter="top-right"
          duration={3.5}
          className="z-1 h-[min(45vh,24vw)] max-sm:h-[40vw]"
        />
      </Hero>
    </main>
  )
}
