import homeBadge from "@/assets/images/home-badge.webp"
import rsvpBadge from "@/assets/images/rsvp-badge.webp"
import { SmartLink } from "@/components/site/SmartLink"
import { Accent } from "@/components/site/typography"
import { pages } from "@/content/pages"
import { wedding } from "@/content/wedding"
import { cn } from "@/lib/utils"

type PageNavProps = {
  /** Links to sections of the current page. Leave out to show only the two badges. */
  items?: { label: string; href: string }[]
}

/** Floating bar on inner pages: Home badge, optional section menu, RSVP badge. */
export function PageNav({ items }: PageNavProps) {
  return (
    <nav
      className={cn(
        "fixed inset-x-0 bottom-[5%] z-4 mx-auto flex h-[70px] items-center justify-center",
        items ? "w-fit max-sm:h-[50px]" : "w-[80vw] justify-between",
      )}
    >
      <SmartLink
        href={pages.home.path}
        className="group z-4 mr-4 shrink-0 max-sm:fixed max-sm:top-4 max-sm:left-4 max-sm:mr-0"
      >
        <img src={homeBadge} alt="Home" className="size-[70px] max-w-none rounded-full shadow-leaf" />
        {/* On hover the whole bar turns into a "take me back" message. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-5 flex items-center rounded-full bg-white opacity-0 shadow-leaf-lg transition-all duration-800 ease-in-out group-hover:opacity-100 max-md:hidden"
        >
          <img src={homeBadge} alt="" className="size-[70px] max-w-none rounded-full shadow-leaf" />
          <span className="w-full text-center text-[1.4rem] text-moss">
            Take me back. <Accent>Now.</Accent>
          </span>
        </span>
      </SmartLink>

      {items && (
        <div className="flex h-full w-[70vw] items-center justify-around rounded-full bg-white shadow-leaf max-sm:w-[90vw]">
          {items.map((item) => (
            <SmartLink
              key={item.href}
              href={item.href}
              className="border-b border-transparent font-nav text-[1.4rem] font-medium text-moss transition-all duration-1000 ease-in-out hover:border-moss max-sm:text-[1.26rem]"
            >
              {item.label}
            </SmartLink>
          ))}
        </div>
      )}

      <SmartLink
        href={wedding.innerPageRsvpUrl}
        className="ml-4 shrink-0 max-sm:fixed max-sm:top-4 max-sm:right-4 max-sm:ml-0"
      >
        <img
          src={rsvpBadge}
          alt="RSVP"
          className="size-[70px] max-w-none rounded-full shadow-leaf transition-all duration-800 ease-in-out hover:scale-110 hover:shadow-glow-lg"
        />
      </SmartLink>
    </nav>
  )
}
