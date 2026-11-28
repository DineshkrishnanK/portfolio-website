# Dinesh K · Portfolio v2

Personal portfolio for Dinesh K, Full Stack Developer and Data Analyst.
Next.js 16, React 19, Tailwind CSS 4, Motion, Geist. Exports as a static site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
```

Needs Node 24 (`nvm use`).

## Change the content

Every word, link and number lives in [src/content/profile.ts](src/content/profile.ts).
Components only read from it.

| To change | Edit |
|---|---|
| Photo | replace `src/assets/dinesh.jpeg` (square or portrait, ~1000px) |
| Resume | replace `public/Dinesh_K_Resume.pdf` |
| LeadAtoZ screenshot | replace `src/assets/work/leadatoz.jpg` (16:10) |
| Add a project image | put it in `src/assets/work/`, import it in `profile.ts`, set `image` |
| Colours | `--accent` (blue) and `--accent-2` (cyan, gradients only) in [src/app/globals.css](src/app/globals.css), light and dark values |
| Share card | `src/app/opengraph-image.png` (1200 x 630) |

## Deploy

**GitHub Pages** (replaces the v1 site): push this folder to the `portfolio-website` repo,
then in the repo go to Settings > Pages > Source and pick "GitHub Actions".
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and publishes on every push
to `main`, and sets the `/portfolio-website` base path for you.

**Vercel**: import the repo. No settings needed; leave `NEXT_PUBLIC_BASE_PATH` empty and set
`NEXT_PUBLIC_SITE_URL` to the final domain so share cards resolve.

## Motion

| Where | What | Why |
|---|---|---|
| Hero | Name rises letter by letter (CSS, runs before hydration) | First impression, no layout shift |
| Hero | Role pill cycles roles and resizes | Shows range without a list |
| Hero | ID card swings in, tilts in 3D, photo drifts, glare follows the pointer | Depth on the one visual that matters |
| Stack strip | Speeds up with scroll velocity, reverses on scroll up | Feels connected to the reader |
| About | Statement fills in word by word with scroll | Reading pace |
| About | Stats count up once | Draws the eye to real numbers |
| Services | Draggable chip playground, spotlight borders, chart bars grow | A live demo instead of a claim |
| Experience | Role card pins, accent line draws down the contributions | Progress through the LeadAtoZ work |
| Work | Section pins; vertical scroll pans projects sideways (desktop) | One project at a time |
| Skills | Tab pill glides, grid staggers in | State change |
| Nav | Active-section pill glides, bar hides on scroll down | Orientation, more room to read |
| Theme | New theme grows out of the toggle as a circle (View Transitions) | Feedback |
| Contact | Words rise in sequence, copy-email confirms with a bubble | Closing moment, feedback |

With `prefers-reduced-motion: reduce` everything settles instantly: no pinning, no marquee,
no tilt, text fully visible.
