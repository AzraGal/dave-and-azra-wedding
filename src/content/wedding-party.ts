import type { Person } from "@/components/site/PeopleGrid"

/**
 * To add a photo: import the image at the top of this file, then set photo to it.
 * role is optional, e.g. "Best Man" or "Maid of Honor".
 */
export const brideAndGroom: Person[] = [
  { name: "Azra", role: "Bride" },
  { name: "Dave", role: "Groom" },
]

export const parents: Person[] = [
  { name: "Allan Gallano", role: "Father of the Bride" },
  { name: "Catherine Gallano", role: "Mother of the Bride" },
  { name: "Jack Saunders", role: "Father of the Groom" },
  { name: "Michele Saunders", role: "Mother of the Groom" },
]

export const groomsmen: Person[] = [
  { name: "Ted Zerbe", role: "Best Man" },
  { name: "Kenny Bruce" },
  { name: "Jake Meredith" },
  { name: "Jude Mathew" },
  { name: "Charlie White" },
  { name: "Ryan Marcovecchio" },
]

export const bridesmaids: Person[] = [
  { name: "Cyra Gallano", role: "Maid of Honor" },
  { name: "Isabela Wilson" },
  { name: "Lorelei Booth" },
  { name: "Alana Heath" },
  { name: "Amy Saunders" },
  { name: "Julia Saunders" },
]

export const littleOnes: Person[] = [
  { name: "Gabby Concordia", role: "Flower Girl" },
  { name: "Andi Concordia", role: "Flower Girl" },
  { name: "Xander Concordia", role: "Ring Bearer" },
]
