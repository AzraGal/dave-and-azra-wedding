import type { ReactNode } from "react"
import { Stack } from "@/components/site/Section"
import { Statement } from "@/components/site/typography"

/** A heading with paragraphs under it, for longer writing. */
export function StoryText({ title, paragraphs }: { title: ReactNode; paragraphs: string[] }) {
  return (
    <Stack className="w-full max-w-[38rem]">
      <Statement className="mb-10 max-md:mb-6">{title}</Statement>
      <div className="flex flex-col gap-5 font-detail text-[1.25rem] leading-relaxed max-md:text-[1.1rem]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Stack>
  )
}
