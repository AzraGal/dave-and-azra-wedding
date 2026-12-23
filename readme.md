# Wedding Website Template

This is a simple, fully responsive wedding website built using only HTML and CSS. It was originally created for my own wedding and, since I think it came out pretty nicely, I decided to share it here.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Usage](#usage)
- [Folder Structure](#folder-structure)
- [Pages](#pages)
- [Contributing](#contributing)
- [License](#license)

## Overview

Here you can see a [live version of the site](https://francesco-puppo.github.io/Wedding-Website-Template/).

![The home page](/docs/preview/wedding-preview-01.jpg)

![The location page](/docs/preview/wedding-preview-02.jpg)

## Features

- Fully responsive
- Built using only HTML and CSS
- Plenty of beautiful entry animations
- Uses CSS variable colours, for easy customisation
- All images are included and can be edited
- Simple three pages structure
- Contains a link to a RSVP form in every page

## Development

The site is built with React, Tailwind and shadcn/ui. Every page lives in `src/pages/`.

```sh
npm install
npm run dev      # local site
npm run build    # typecheck and build into dist/
```

- `src/content/wedding.ts`: names, dates, venues and links
- `src/content/pages.ts`: page addresses, tab titles and nav links
- `src/index.css`: colors, fonts, shadows and animations
- `src/components/site/`: the wedding components
- `src/components/ui/`: shadcn components (add more with `npx shadcn@latest add <name>`)

## Usage

Feel free to modify the HTML and CSS files to customize the website for your own wedding. Here are some suggestions:

- Use find and replace to change main words and links.
- Update the content of each page with your own information.
- Replace placeholder images and assets with your own.

## Pages

### Index
The main page with an overview of everything. It includes links to the other pages.

### Logistics
The church, the reception, directions and hotels, on one scrolling page.

### Story
Dave's version, Azra's version and a photo carousel. The text and photos are in `src/content/story.ts`.

### Wedding Party
Everyone in the wedding, listed in `src/content/wedding-party.ts`.

### FAQ and Prayers
In the nav, with a "more to come" screen until they are written.

### Registry
Shares gift preferences with guests.


## Contributing

Any contributions you make are **greatly appreciated**. 

If you have a suggestion that would make this project better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

Just keep in mind that for me this is a completed project, so I don't know how much time I'll be able to dedicate to it.

## License

Distributed under the MIT License. See LICENSE for more information.