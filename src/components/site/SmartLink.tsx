import type { ComponentProps } from "react"
import { Link } from "react-router"

/**
 * One link for everything: "/page" stays in the site, "#id" scrolls, "https://" opens a new tab.
 * "#id" links leave the address alone, so a reload doesn't skip the top of the page.
 */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link to={href} {...props} />
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return
          event.preventDefault()
          document.getElementById(href.slice(1))?.scrollIntoView()
        }}
        {...props}
      />
    )
  }
  return <a href={href} target="_blank" rel="noreferrer" {...props} />
}
