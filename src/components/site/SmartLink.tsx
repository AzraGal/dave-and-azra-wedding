import type { ComponentProps } from "react"
import { Link } from "react-router"

/** One link for everything: "/page" stays in the site, "#id" scrolls, "https://" opens a new tab. */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link to={href} {...props} />
  if (href.startsWith("#")) return <a href={href} {...props} />
  return <a href={href} target="_blank" rel="noreferrer" {...props} />
}
