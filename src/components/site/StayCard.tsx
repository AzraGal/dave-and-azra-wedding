import { DetailLink, Divider } from "@/components/site/typography"

export type Stay = { kind: string; name: string; description: string; url?: string }

/** A place to stay. Put two side by side in a flex row. */
export function StayCard({ kind, name, description, url }: Stay) {
  return (
    <article className="flex w-1/2 flex-col items-center justify-center px-10 max-md:w-full max-md:px-0">
      <p className="my-4 font-detail text-[1rem] font-extralight">{kind}</p>
      <Divider className="my-0" />
      <h3 className="my-10 text-[2.5rem]">{name}</h3>
      <p className="my-6 font-detail text-[1.5rem] font-extralight">{description}</p>
      {url && (
        <DetailLink href={url} className="text-moss">
          Open
        </DetailLink>
      )}
    </article>
  )
}
