/** Every page's address and browser-tab title. Also read by vite.config.ts at build time. */
export const pages = {
  home: { path: "/", title: "Dave & Azra | The Wedding" },
  logistics: { path: "/logistics", title: "Dave & Azra | Logistics" },
  story: { path: "/story", title: "Dave & Azra | Our Story" },
  weddingParty: { path: "/wedding-party", title: "Dave & Azra | Wedding Party" },
  registry: { path: "/registry", title: "Dave & Azra | Registry" },
  faq: { path: "/faq", title: "Dave & Azra | FAQ" },
  prayers: { path: "/prayers", title: "Dave & Azra | Prayer Requests" },
  rsvp: { path: "/rsvp", title: "Dave & Azra | RSVP" },
}

/** Links in the site nav, in order. Home and RSVP have their own badges. */
export const navLinks = [
  { label: "Logistics", href: pages.logistics.path },
  { label: "Story", href: pages.story.path },
  { label: "Wedding Party", href: pages.weddingParty.path },
  { label: "Registry", href: pages.registry.path },
  { label: "FAQ", href: pages.faq.path },
  { label: "Prayers", href: pages.prayers.path },
]
