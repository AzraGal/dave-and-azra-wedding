import couple from "@/assets/images/couple.webp"
import coupleBench from "@/assets/images/couple-bench.webp"
import coupleRing from "@/assets/images/couple-ring.webp"
import coupleWalking from "@/assets/images/couple-walking.webp"
import hands from "@/assets/images/hands.webp"
import type { CarouselPhoto } from "@/components/site/PhotoCarousel"

/** Each quoted string is one paragraph. */
export const stories = {
  dave: ["Dave's side of the story to come."],
  azra: ["Azra's side of the story to come."],
}

/** Photos on the Story page, in order. Leave out src to show a "Photo to come" tile. */
export const storyPhotos: CarouselPhoto[] = [
  { src: coupleRing, alt: "Dave and Azra smiling, Azra showing the ring" },
  { src: coupleBench, alt: "Dave and Azra sitting together on a bench" },
  { src: hands, alt: "Dave and Azra holding hands, with the ring" },
  { src: couple, alt: "Dave and Azra laughing together" },
  { src: coupleWalking, alt: "Dave and Azra walking hand in hand" },
]
