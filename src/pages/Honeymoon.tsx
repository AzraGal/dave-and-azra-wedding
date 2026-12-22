import hummingbirds from "@/assets/images/hummingbirds.webp"
import { PageHero } from "@/components/site/PageHero"
import { PageNav } from "@/components/site/PageNav"
import { AccentLink } from "@/components/site/typography"
import { wedding } from "@/content/wedding"

export function Honeymoon() {
  const { iban, accountName, donateUrl } = wedding.honeymoonFund
  return (
    <>
      <PageNav />
      <main>
        <PageHero
          image={hummingbirds}
          title={
            <>
              You can donate using the IBAN below or via{" "}
              <AccentLink href={donateUrl} className="text-sage hover:text-white">
                this link
              </AccentLink>
              .
            </>
          }
        >
          <div className="my-4">
            <p className="mb-4 text-[2rem] max-md:text-[1.5rem]">{iban}</p>
            <p className="text-[1.5rem] max-md:text-[1.2rem]">{accountName}</p>
          </div>
        </PageHero>
      </main>
    </>
  )
}
