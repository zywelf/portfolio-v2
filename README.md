<div align="center">

# { zywel }

**My portfolio, in pixel art. It has a mascot, and the mascot has moods.**

[**Visit the site →**](https://zywelfankam.vercel.app/en)

![Next.js 16](https://img.shields.io/badge/Next.js-16-18181b?style=flat-square&logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-18181b?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-18181b?style=flat-square&logo=typescript)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-18181b?style=flat-square&logo=tailwindcss)

<a href="https://zywelfankam.vercel.app/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.png">
    <img src=".github/images/home-light.png" alt="Home page: the title on the left, the mascot with its speech bubble on the right" width="800">
  </picture>
</a>

</div>

## Meet the mascot

Two curly braces and a face. It floats in the home page and next to the contact form, and it pays attention to what you do.

<img src=".github/images/mascot-moods.svg" alt="The seven moods of the mascot: idle, thinking, happy, skeptical, sad, ironic and sleepy" width="100%">

| Mood          | When you see it                                        |
| ------------- | ------------------------------------------------------ |
| **idle**      | Most of the time. Hover, tap or Tab to it to say hello |
| **thinking**  | Your message is being sent                             |
| **happy**     | Your message was sent                                  |
| **skeptical** | You left something wrong or empty in the form          |
| **sad**       | Something broke, and it was not your fault             |
| **ironic**    | Every few minutes, when it has a fun fact to share     |
| **sleepy**    | You have not touched anything for a minute             |

### It dresses up, too

Fifteen outfits, picked by today's date in Italy. Easter and Carnival move every year, so the site calculates them.

<div align="center">
  <img src=".github/images/mascot-holidays.svg" alt="The fifteen holiday outfits of the mascot, from New Year to Christmas" width="800">
</div>

### How it is drawn

There are no image files on the site for it. Every mood is plain text, where one character is one pixel:

```text
....{{{............}}}....
...{{................}}...
...{{................}}...
...{{................}}...
...{{....oo....oo....}}...
...{{....oo....oo....}}...
.{{......oo....oo......}}.
.{{....................}}.
...{{................}}...
...{{.......mm.......}}...
...{{................}}...
...{{................}}...
...{{................}}...
....{{{............}}}....
```

[`pixel-art.ts`](src/lib/pixel-art.ts) turns the text into SVG shapes and adds the dark outline by itself. To open its mouth wider, type one more `m`.

## What else is in here

- **Two languages.** Italian and English. When you switch, the new text is typed on the screen letter by letter.
- **Two themes.** Dark by default, light with one click.
- **A mobile app you can try.** My [Task Manager](https://zywelfankam.vercel.app/en/projects/task-manager-app) runs inside a phone drawn on the page, no install needed.
- **A contact form that works.** Data is checked with Zod in the API, and the email is sent with Resend.
- **My favourite games.** Covers come from the RAWG API. If RAWG is slow or offline, the rest of the page does not wait for it.
- **Respect for your settings.** If you prefer reduced motion, the mascot stays still and its sentences appear at once.

## Built with

| Part             | Tools                                         |
| ---------------- | --------------------------------------------- |
| **App**          | Next.js 16 (App Router), React 19, TypeScript |
| **Style**        | Tailwind CSS 4, shadcn/ui, next-themes        |
| **Languages**    | next-intl                                     |
| **Contact form** | Zod, Resend, React Email                      |
| **Hosting**      | Vercel, with Analytics and Speed Insights     |

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/zywelf/portfolio-v2.git
cd portfolio-v2
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

The site also runs without API keys. To turn on everything, create a `.env.local` file:

```bash
RESEND_API_KEY=   # contact form, from resend.com
RAWG_API_KEY=     # game covers, from rawg.io/apidocs
```

## Find your way around

```text
messages/           all the texts, in Italian and English
src/
├── app/            pages, API route and global styles
├── components/
│   ├── demos/      the Task Manager demo
│   ├── layout/     navbar, footer, theme, mascot provider
│   ├── sections/   the sections of the home page
│   └── ui/         small reusable pieces, mascot included
├── data/           projects, skills, mascot drawings and outfits
├── hooks/          contact form logic
└── lib/            holidays, pixel art, games API
```

## Say hi

I'm Zywel, a full stack developer in Italy, moving towards AI. The easiest way to reach me is the [contact form](https://zywelfankam.vercel.app/en#contact). The mascot will let you know if it went through.

## License

[MIT](LICENSE). The fonts in `src/fonts` have their own [Open Font License](src/fonts/OFL.txt).
