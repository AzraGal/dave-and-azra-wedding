import { Stack } from "@/components/site/Section"
import { Accent, DetailLink, Heading, Subtext } from "@/components/site/typography"
import { cn } from "@/lib/utils"

type VenueCardProps = {
  title: string
  name: string
  address: string
  mapUrl: string
  align?: "start" | "end"
}

export function VenueCard({ title, name, address, mapUrl, align = "start" }: VenueCardProps) {
  return (
    <Stack>
      <Heading className="text-start">
        <Accent>{title}</Accent>
      </Heading>
      <Subtext className={cn(align === "end" ? "text-end" : "text-start")}>
        <Accent>{name}</Accent>
        <br /> {address}
      </Subtext>
      <p className="my-4 flex justify-center">
        <DetailLink href={mapUrl}>Open in Maps</DetailLink>
      </p>
    </Stack>
  )
}
