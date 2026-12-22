import badge from "@/assets/images/rsvp-badge.webp"
import { SmartLink } from "@/components/site/SmartLink"

/** Round RSVP button that floats in the corner of the page. */
export function RsvpBadge({ href }: { href: string }) {
  return (
    <div className="fixed right-8 bottom-8 z-4 animate-enter-bottom-right [animation-duration:3.5s] max-sm:right-4 max-sm:bottom-4">
      <SmartLink href={href} className="block">
        <img
          src={badge}
          alt="RSVP"
          className="h-20 max-w-none rounded-full shadow-glow transition-all duration-800 ease-in-out hover:scale-110 hover:shadow-glow-lg"
        />
      </SmartLink>
    </div>
  )
}
