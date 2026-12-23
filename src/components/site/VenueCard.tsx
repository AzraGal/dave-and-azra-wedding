import { Stack } from "@/components/site/Section"
import { Accent, DetailLink, Heading, Script, Subtext } from "@/components/site/typography"

type VenueCardProps = {
  /** Shown after "The", in the script font. */
  title: string
  /** Shown under the title, e.g. "2:00 PM". */
  time: string
  name: string
  address: string
  description: string
  parking: string
}

export function VenueCard({ title, time, name, address, description, parking }: VenueCardProps) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}`)}`
  return (
    <Stack className="max-w-[32rem]">
      <Heading className="mt-0 mb-6">
        The <Script>{title}</Script>
      </Heading>
      <p className="mb-8 text-[1.75rem] text-moss">{time}</p>
      <Subtext>
        <Accent>{name}</Accent>
        <span className="block text-balance">{address}</span>
      </Subtext>
      <p className="my-4">
        <DetailLink href={mapUrl}>Open in Maps</DetailLink>
      </p>
      <p className="mt-4 font-detail text-[1.25rem] text-balance">{description}</p>
      <p className="mt-4 font-detail text-[1.25rem] text-balance">
        <strong className="font-semibold">Parking:</strong> {parking}
      </p>
    </Stack>
  )
}
