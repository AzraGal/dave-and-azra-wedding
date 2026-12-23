import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

export type CarouselPhoto = { src?: string; alt: string }

const placeholderColors = ["bg-forest", "bg-rust", "bg-crimson", "bg-rose"]

const arrow =
  "size-12 cursor-pointer border-sage/60 bg-white text-moss shadow-none hover:bg-moss hover:text-white max-md:static max-md:translate-y-0"

/** Photos that loop: three at a time, two on tablets, one on phones. Swipe, drag, or use the arrows. */
export function PhotoCarousel({ photos, label }: { photos: CarouselPhoto[]; label: string }) {
  return (
    // The vh limit keeps a row of tall photos, plus the heading, on one screen.
    <Carousel
      opts={{ loop: true, align: "start" }}
      aria-label={label}
      className="w-full max-w-[min(68rem,105vh)] max-lg:max-w-[min(40rem,75vh)] max-md:max-w-[min(20rem,36vh)]"
    >
      <CarouselContent className="-ml-6">
        {photos.map((photo, index) => (
          <CarouselItem key={index} className="basis-1/3 pl-6 max-lg:basis-1/2 max-md:basis-full">
            {photo.src ? (
              <img src={photo.src} alt={photo.alt} className="aspect-2/3 w-full rounded-3xl object-cover" />
            ) : (
              <div
                className={cn(
                  "flex aspect-2/3 w-full items-center justify-center rounded-3xl p-4 text-butter",
                  placeholderColors[index % placeholderColors.length],
                )}
              >
                {photo.alt}
              </div>
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="max-md:mt-6 max-md:flex max-md:justify-center max-md:gap-4">
        <CarouselPrevious className={cn(arrow, "md:-left-20")} />
        <CarouselNext className={cn(arrow, "md:-right-20")} />
      </div>
    </Carousel>
  )
}
