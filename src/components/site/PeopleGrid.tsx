import { User } from "lucide-react"
import { cn } from "@/lib/utils"

export type Person = { name: string; role?: string; photo?: string }

const circles = {
  medium: "size-[min(11rem,17vh)] max-md:size-28",
  large: "size-[min(18rem,32vh)] max-md:size-36",
}
/** How wide each person's spot is. Rows are centred, so an odd one out sits in the middle. */
const rows = {
  2: { list: "max-w-[48rem]", item: "w-1/2" },
  3: { list: "max-w-[52rem]", item: "w-1/3" },
  4: { list: "max-w-[62rem] max-lg:max-w-[36rem]", item: "w-1/4 max-lg:w-1/2" },
}
const placeholderColors = ["bg-forest", "bg-rust", "bg-crimson", "bg-rose"]

type PeopleGridProps = {
  people: Person[]
  /** People in each row. Phones always show two, and rows of four become two on tablets. */
  perRow?: keyof typeof rows
  size?: keyof typeof circles
}

/** Round photos with names under them. Shows a colored circle until there is a photo. */
export function PeopleGrid({ people, perRow = 3, size = "medium" }: PeopleGridProps) {
  return (
    <ul className={cn("relative flex w-full flex-wrap justify-center gap-y-8 max-md:max-w-[22rem]", rows[perRow].list)}>
      {people.map(({ name, role, photo }, index) => (
        <li key={name} className={cn("flex flex-col items-center px-2 max-md:w-1/2", rows[perRow].item)}>
          {photo ? (
            <img src={photo} alt="" className={cn("rounded-full object-cover", circles[size])} />
          ) : (
            <div
              aria-hidden
              className={cn(
                "flex items-center justify-center rounded-full text-butter",
                circles[size],
                placeholderColors[index % placeholderColors.length],
              )}
            >
              <User className="size-1/3" strokeWidth={1.5} />
            </div>
          )}
          <p className="mt-4 text-[1.25rem] max-md:text-[1.1rem]">{name}</p>
          {role && <p className="font-detail text-[1rem] text-moss">{role}</p>}
        </li>
      ))}
    </ul>
  )
}
