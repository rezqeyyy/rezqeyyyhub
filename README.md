# Rizqi Asan Masika, portfolio

![The name Rizqi Asan Masika in huge letters, three of them turned over in colour](public/og.png)

My full name has fifteen letters. Turn them over and they spell what I do:

| Front | Back |
| ------ | ------ |
| RIZQI | VIDEO |
| ASAN | CODE |
| MASIKA | DESIGN |

The whole site is built on that idea. Letters, project covers, buttons and page changes all have two sides.

**Live site:** coming soon

## What's inside

- **18 projects** in code and design, each with its own page: the front (what you see) and the back (how it works)
- **5 small demos** you can play with in the browser
- **5 edited videos**, shown as stills that cut from one to the next
- **A contact board** that spells the visitor's own name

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
- [Archivo](https://fonts.google.com/specimen/Archivo), with the big letters redrawn as SVG to fill each tile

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
public/                 fonts, icons and resized pictures
scripts/images.mjs      picture resizing
src/
  app/                  pages, styles, sitemap and 404
  components/           page sections, cards and the letter board
  components/play/      the five demos
  data/site.ts          every text and project
  motion/               letters, scrolling and page changes
```

**To change a text or add a project,** edit `src/data/site.ts`.

**To add a picture,** put a PNG in `art/work/`, run `npm run images`, then use its file name in `site.ts`.

The design decisions are written down in [DESIGN.md](DESIGN.md).

## Accessibility

- Works with a keyboard and has a skip link
- Respects the reduced motion setting: nothing moves by itself
- The video stills have a pause button

## Credits

Several projects were made in teams. Teammates are named on the project pages.

The code is here to read and learn from. Please don't reuse my name, photos or project content.

## Contact

Rizqi Asan Masika, informatics student from Jakarta, studying in Malaysia.

[rizqiasanmm@gmail.com](mailto:rizqiasanmm@gmail.com) · [github.com/rezqeyyy](https://github.com/rezqeyyy)