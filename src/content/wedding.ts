/** Names, dates, venues and links live here so pages never hard-code them. */

export const wedding = {
  couple: "Dave & Azra",
  date: "09.25.27",
  city: "Philadelphia, PA",
  // Placeholder text and links carried over from the template.
  rsvpDeadline: "April 30, 2022",
  rsvpFormUrl:
    "https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAAa8nI3dUN0tCVUtMUzBRQjVTMkUwU0dXU1oyVkFGRS4u",
  // time and description are placeholders until you fill them in.
  venues: {
    ceremony: {
      title: "Ceremony",
      time: "Time to come",
      name: "St. Agatha St. James Parish",
      address: "3728 Chestnut Street, Philadelphia, PA 19104",
      description: "A short description of the church to come.",
      parking: "Lots of options near the church.",
    },
    reception: {
      title: "Reception",
      time: "Time to come",
      name: "Kings Mills",
      address: "6000 Pennell Road, Media, PA 19063",
      description: "A short description of the venue to come.",
      parking: "Free at the venue.",
    },
  },
  directions: [
    {
      title: "By plane",
      text: "Fly into Philadelphia International Airport (PHL). From there, take a taxi, a rideshare or the SEPTA Airport Line train.",
    },
    {
      title: "By train",
      text: "Amtrak and SEPTA trains stop at 30th Street Station, about a mile from the church.",
    },
    {
      title: "By shuttle",
      text: "For out-of-town guests, a shuttle will run from the ceremony to the reception, and back again afterward. Times to come.",
    },
  ],
  // Placeholders. Add a url to show an "Open" link under a hotel.
  stays: [
    { kind: "Hotel", name: "Hotel one", description: "Hotel details to come." },
    { kind: "Hotel", name: "Hotel two", description: "Hotel details to come." },
  ],
}
