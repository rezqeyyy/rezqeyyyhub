# Rizqi Asan Masika, portfolio

![A 3D cartoon of Asan jumping next to the words I code it, I draw it, I make it move](public/og.png)

I code it, I draw it, I make it move. The guy jumping on the front page is a cartoon version of me. The coffee cup is Kopi Kap, a mascot I designed for a student competition.

**Live site:** coming soon

## Pages

| Page | What's there |
| ------ | ------ |
| `/` | The short version |
| `/work` | 18 projects with a filter, each with its own page, and stills from 5 video edits |
| `/capabilities` | What I make, with projects that show it |
| `/about` | My story, tools, hobbies and Endang, my cat |
| `/labs` | 5 small demos you can play with |
| `/inquire` | A letter in four steps. It opens your own mail app, nothing is stored |

While a page loads, I chase Endang, my cat, across the screen.

## The demos

| Project | What it is | Try it |
| ------ | ------ | ------ |
| **Real or AI** | Detects AI-generated pictures | Find the three tiles that were tampered with |
| **IHSG** | Estimates the opening value of the Jakarta stock index | Move the markets and let 40 trees vote |
| **AppSco** | Estimates scoliosis risk from a photo | Bend a spine and watch the angle |
| **Keeva** | Predicts which customers are about to leave | Choose when to pick up the phone |
| **DeLISA** | Screens pregnant women in Depok for preeclampsia | Turn over risk factors and see the rule decide |

The demos explain an idea. They don't call the real models, and they are not medical or financial advice.

## Built with

- [Next.js](https://nextjs.org) (App Router, static export), React and TypeScript
- [GSAP](https://gsap.com) for the motion and [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- Plain CSS, no UI framework
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- [Blender](https://www.blender.org) for the 3D character and covers

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| ------ | ------ |
| `npm run dev` | Starts the development server |
| `npm run build` | Writes the finished site to `out/` |
| `npm start` | Serves the finished site from `out/` |
| `npm run images` | Resizes the pictures in `art/` for the web |

## Where things are

```
art/                    original pictures
public/                 fonts, icons, resized pictures and the character loops
scripts/images.mjs      picture resizing
src/
  app/                  pages, styles, sitemap and 404
  components/           page sections, cards and shapes
  components/play/      the five demos
  data/site.ts          every text and project
  motion/               scrolling, video stills and page changes
```

**To change a text or add a project,** edit `src/data/site.ts`.

**To add the official Spotify logo,** fill in `offline.spotify.logo` in the same file.

**To add a picture,** put a PNG in `art/work/`, run `npm run images`, then use its file name in `site.ts`.

The design decisions are written down in [DESIGN.md](DESIGN.md).

## Accessibility

- Works with a keyboard and has a skip link
- Respects the reduced motion setting: nothing moves by itself
- The hero and the video stills have pause buttons

## Credits

Several projects were made in teams. Teammates are named on the project pages.

The code is here to read and learn from. Please don't reuse my name, photos or project content.

## Contact

Rizqi Asan Masika, informatics student from Jakarta, studying in Malaysia.

[rizqiasanmm@gmail.com](mailto:rizqiasanmm@gmail.com) · [github.com/rezqeyyy](https://github.com/rezqeyyy)
