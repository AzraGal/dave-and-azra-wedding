import { PageHero } from "@/components/site/PageHero"
import { PageNav } from "@/components/site/PageNav"

/** Carried over as it was: one field, and nothing is sent anywhere yet. */
export function Rsvp() {
  return (
    <>
      <PageNav />
      <main>
        <PageHero title="RSVP.">
          <form className="flex flex-col items-center">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="user_name"
              required
              className="border border-sage bg-white px-1 text-black"
            />
          </form>
        </PageHero>
      </main>
    </>
  )
}
