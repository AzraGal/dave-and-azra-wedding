import { useLayoutEffect } from "react"
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router"
import { pages } from "@/content/pages"
import { Home } from "@/pages/Home"
import { Honeymoon } from "@/pages/Honeymoon"
import { Location } from "@/pages/Location"
import { Rsvp } from "@/pages/Rsvp"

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
    <Routes>
      <Route path={pages.home.path} element={<Home />} />
      <Route path={pages.location.path} element={<Location />} />
      <Route path={pages.honeymoon.path} element={<Honeymoon />} />
      <Route path={pages.rsvp.path} element={<Rsvp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
