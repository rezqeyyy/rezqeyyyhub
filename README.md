# Hi, I'm Asan

![A 3D cartoon of Asan jumping next to the words I code it, I draw it, I make it move](public/og.png)

This is my portfolio. You can see it here: **[rezqeyyyhub.vercel.app](https://rezqeyyyhub.vercel.app)**

I'm Rizqi Asan Masika, an informatics student from Jakarta who also studies in Malaysia. I build apps, train AI models, draw and edit video. I wanted one place for all of it, and a page of screenshots felt boring, so I turned myself into a 3D cartoon and let him show you around.

You don't need to know anything about code to look around. Open the link and click whatever looks fun.

## What you'll find

- **My work.** 18 projects, some made alone and many made in teams. Each one has its own page with what it does and how it works.
- **Labs.** Five small toys to play with. You can hunt for the parts of a picture that were faked, or bend a spine and watch the angle change.
- **About me.** My story so far, the games I play and two songs I love. One of them starts when you open the page, and there's a button to stop it.
- **Endang.** My cat, half American Curl and half Munchkin. I chase her on the loading screen and I never catch her.
- **Inquire.** A short form that turns into an email to me. Nothing you type is saved on the site.

Try opening the menu and moving your mouse. My face follows it.

## The projects behind the toys

**Real or AI** tells you whether a picture was made by AI. **AppSco**, my thesis, estimates scoliosis risk from a photo of someone's back. **DeLISA** helps health workers in Depok check pregnant women for preeclampsia. **Keeva** predicts which customers are about to leave, and **IHSG** estimates where the Jakarta stock index will open.

The toys only explain the idea. They don't run the real models, so please don't use them for medical or money decisions.

## Want to run it yourself?

You need [Node.js](https://nodejs.org) 20.9 or newer. Download this project, open a terminal in its folder and type:

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser. That's all.

<details>
<summary>For developers</summary>

It's a [Next.js](https://nextjs.org) site in TypeScript, exported as plain files. [GSAP](https://gsap.com) moves things, [Lenis](https://github.com/darkroomengineering/lenis) smooths the scrolling on computers, and the styling is ordinary CSS. The character was made in [Blender](https://www.blender.org).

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

[DESIGN.md](DESIGN.md) explains why it looks the way it does. The site works with a keyboard, and if your device is set to reduce motion, it keeps still.

</details>

## Thank you

To everyone I made these projects with. Your names are on the project pages.

You're welcome to read the code and learn from it. Please don't reuse my name, my pictures or the projects as your own.

## Say hi

[rizqiasanmm@gmail.com](mailto:rizqiasanmm@gmail.com) or [github.com/rezqeyyy](https://github.com/rezqeyyy). I'm looking for an internship in AI or software, so if you know of one, I'd love to hear from you.
