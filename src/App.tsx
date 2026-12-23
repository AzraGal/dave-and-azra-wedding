import { useLayoutEffect } from "react"
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router"
import { SiteNav } from "@/components/site/SiteNav"
import { Script } from "@/components/site/typography"
import { pages } from "@/content/pages"
import { ComingSoon } from "@/pages/ComingSoon"
import { Home } from "@/pages/Home"
import { Logistics } from "@/pages/Logistics"
import { Registry } from "@/pages/Registry"
import { Rsvp } from "@/pages/Rsvp"
import { Story } from "@/pages/Story"
import { WeddingParty } from "@/pages/WeddingParty"

/** Updates the tab title, and starts each page at the top or at the #section in its link. */
function usePageChange() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/"
    const page = Object.values(pages).find((p) => p.path === path)
    if (page) document.title = page.title
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView({ behavior: "instant" })
    // Otherwise leave the position alone on back/forward and reload; the browser restores it.
    else if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash, navigationType])
}

export function App() {
  usePageChange()
  return (
    <>
      <SiteNav />
      <Routes>
        <Route path={pages.home.path} element={<Home />} />
        <Route path={pages.logistics.path} element={<Logistics />} />
        <Route path={pages.story.path} element={<Story />} />
        <Route path={pages.weddingParty.path} element={<WeddingParty />} />
        <Route path={pages.faq.path} element={<ComingSoon title="FAQ" color="rust" />} />
        <Route path={pages.prayers.path} element={<ComingSoon title={<>Prayer <Script>Requests</Script></>} color="forest" />} />
        <Route path={pages.registry.path} element={<Registry />} />
        <Route path={pages.rsvp.path} element={<Rsvp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
