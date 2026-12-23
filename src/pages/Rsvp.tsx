import coupleWalking from "@/assets/images/couple-walking.webp"
import { PhotoHero } from "@/components/site/PhotoHero"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/** One field for now. Nothing is sent anywhere yet. */
export function Rsvp() {
  return (
    <main>
      <PhotoHero
        photo={{ src: coupleWalking, alt: "Dave and Azra walking hand in hand" }}
        photoClassName="object-bottom"
        textAt="top"
      >
        <div className="flex w-full max-w-[26rem] animate-focus-in flex-col items-center px-8">
          <h1 className="mb-10 text-[4rem] font-bold max-lg:text-[3rem] max-lg:landscape:mb-6">RSVP.</h1>
          <form className="flex w-full flex-col items-center gap-4" onSubmit={(event) => event.preventDefault()}>
            <Label htmlFor="invite-code" className="text-[1.25rem]">
              Invite code
            </Label>
            <Input
              id="invite-code"
              name="invite_code"
              autoComplete="off"
              className="h-14 rounded-full border-2 border-butter bg-wine/40 px-6 text-center text-[1.25rem] shadow-none focus-visible:border-butter focus-visible:ring-butter/40 md:text-[1.25rem]"
            />
          </form>
        </div>
      </PhotoHero>
    </main>
  )
}
