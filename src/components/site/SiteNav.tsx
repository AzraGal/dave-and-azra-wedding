import { Menu, X } from "lucide-react"
import { Dialog } from "radix-ui"
import { NavLink, useLocation } from "react-router"
import homeBadge from "@/assets/images/home-badge.webp"
import rsvpBadge from "@/assets/images/rsvp-badge.webp"
import { SmartLink } from "@/components/site/SmartLink"
import { Accent } from "@/components/site/typography"
import { navLinks, pages } from "@/content/pages"

/**
 * Stays on screen on every page: Home badge (not on Home itself), page links, RSVP badge.
 * At 768px and below the badges move to the top corners and the links go into a menu.
 */
export function SiteNav() {
  const isHome = useLocation().pathname === pages.home.path
  return (
    <nav
      aria-label="Site"
      className="fixed inset-x-0 bottom-[5%] z-4 mx-auto flex h-[70px] w-fit items-center justify-center max-md:h-[50px]"
    >
      {!isHome && (
        <SmartLink
          href={pages.home.path}
          className="group z-4 mr-4 shrink-0 max-md:fixed max-md:top-4 max-md:left-4 max-md:mr-0"
        >
          <img src={homeBadge} alt="Home" className="size-[70px] max-w-none rounded-full shadow-leaf" />
          {/* On hover the whole bar turns into a "take me back" message. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-5 flex items-center rounded-full border border-sage/60 bg-white opacity-0 transition-all duration-800 ease-in-out group-hover:opacity-100 max-md:hidden"
          >
            <img src={homeBadge} alt="" className="size-[70px] max-w-none rounded-full shadow-leaf" />
            <span className="w-full text-center text-[1.4rem] text-moss">
              Take me back. <Accent>Now.</Accent>
            </span>
          </span>
        </SmartLink>
      )}

      <div className="flex h-full w-[70vw] max-w-[1100px] items-center justify-around rounded-full border border-sage/60 bg-white px-4 max-md:hidden">
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            to={link.href}
            className="border-b border-transparent font-body text-[1.1rem] whitespace-nowrap text-moss transition-all duration-1000 ease-in-out hover:border-moss aria-[current=page]:border-moss max-lg:text-[0.9rem]"
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <MobileMenu />

      <SmartLink
        href={pages.rsvp.path}
        className="ml-4 shrink-0 max-md:fixed max-md:top-4 max-md:right-4 max-md:ml-0"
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

const menuLinks = [
  { label: "Home", href: pages.home.path },
  ...navLinks,
  { label: "RSVP", href: pages.rsvp.path },
]

/** The Menu button and the full-screen list it opens. */
function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex h-full cursor-pointer items-center gap-3 rounded-full border border-sage/60 bg-white px-7 font-body text-[1.1rem] text-moss md:hidden">
        <Menu aria-hidden className="size-5" /> Menu
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex animate-focus-in flex-col items-center overflow-y-auto bg-wine px-8 py-20 text-butter [animation-duration:0.3s] md:hidden"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Dialog.Close aria-label="Close menu" className="absolute top-4 right-4 cursor-pointer p-3">
            <X className="size-8" />
          </Dialog.Close>
          <div className="my-auto flex flex-col items-center gap-5">
            {menuLinks.map((link) => (
              <Dialog.Close asChild key={link.href}>
                <NavLink
                  to={link.href}
                  end
                  className="border-b border-transparent font-body text-[1.6rem] aria-[current=page]:border-butter"
                >
                  {link.label}
                </NavLink>
              </Dialog.Close>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
