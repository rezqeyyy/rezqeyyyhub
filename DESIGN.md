# Design notes

**Idea.** A cartoon Asan jumps, waves and holds up his work. No real photo of him is used on the page.
**Reference.** Asan asked for a site like joseadrianbuctuanon.dev. Followed closely: dark ground, one accent, stepped capitals with small shapes, a big 3D character over the first screen, words on a wave, a sentence that flies in, tiles with a white panel, sliding rows of covers, a filter with a list, a huge email. Not copied: his character, dog, drawings, logo, font, colours and words.

**Character.** Modelled in code and rendered in Blender for this site: swept-back black hair, sunglasses on the head, white shirt, tie, red bead bracelet. His sidekick is Kopi Kap, the mascot from Asan's own KMIPN VI project.
**How he moves.** `Actor.tsx` shows a still picture first, then plays a small video on a canvas. The video holds colour on top and transparency below, because browsers don't agree on see-through video. On phones he holds still while the page scrolls.
**Palette.** Ground #101011, white #f5f3ef, accent #ffd02b. Indigo and red only on the character, his things and the demos.
**Type.** Plus Jakarta Sans, a typeface first made for the city of Jakarta.
**Phones.** Nothing is pinned, scrolling is native, the rows of covers move by themselves and can be swiped.
**Reduced motion.** Still pictures, no flying words. There is also a pause button on the first screen.

**Pages.** Home only teases, in the order of the reference: who he is, numbers, who it was for, what he makes, tools, work, labs, contact. One or two lines each, with a link. Work, Capabilities, About, Labs and Inquire hold the detail.
**Loading.** Asan chases his own cat, Endang: American Curl and Munchkin, so curled ears and short legs. The bar follows fonts, pictures and the page itself, at most 2.4 seconds. Between pages the same chase crosses a yellow curtain.
**Menu.** 77 pictures of his face, 11 directions by 7. He follows the pointer, or the finger on a touch screen (15 pictures). Upright screens put the words on top and give him the rest.
**Hobbies.** Games are named in text only: no game art or logos. The Spotify button has a slot for the official logo (`offline.spotify.logo`).
**Clients.** A quiet centred row on the front page: official logo, name below, one name lighting up after the other. Role, time and work are on About (`Clients.tsx`). Logos keep their own colours and are never redrawn.
**Music.** Fine Today and Karolina play in the official Spotify player (`Tunes.tsx`). Opening About starts one, the next visit starts the other. A round button stops it, and after that it stays off. Songs are never copied into this project.
**Hands.** Four fingers and a thumb, three bones each, with palm pads and nails. He always holds things with a real grip, thumb on the other side.
**One shape for every phone.** The petal between words is a glyph in `marks.woff2`. Star signs from the keyboard become emoji on an iPhone, so don't use them.

## Notes for updating the site

| Command | What it does |
| ------ | ------ |
| `npm run dev` | Starts it on your computer |
| `npm run build` | Writes the finished site to `out/` |
| `npm start` | Serves `out/` |
| `npm run images` | Resizes the pictures in `art/` for the web |

Where to change things:

- Text, projects, clients, songs and links: `src/data/site.ts`
- Client logos: put the file in `public/logo/` and write its file name next to the client's name in `site.ts`
- Pictures: put a PNG in `art/work/`, run `npm run images`, then use its file name in `site.ts`
- Pages and styles: `src/app/`
- Sections and the five toys: `src/components/`
- Movement: `src/motion/`
