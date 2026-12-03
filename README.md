# Brynlee Ko: portfolio

My personal portfolio: software engineering + UX, with a scrapbook-meets-arcade look.
*I design it, then I build it.*

**Live site:** https://brynleeko.com

## What's in here

```
index.html              the whole page (layout and styling are inline, exactly as designed)
css/style.css           themes, fonts, hover + scroll animations, responsive fixes
js/main.js              theme switcher, scroll effects, letter wave, Access Pass tilt,
                        image/video slots, video toggles, "Show more projects"
assets/images/          photos, screenshots and demo videos for every card (see below)
assets/fonts/           self-hosted fonts (+ their licenses)
assets/Daon_Ko_Resume.pdf   the resume behind the "Resume" buttons
assets/favicon.svg      the little sparkle in the browser tab
assets/dishbook-before/ raw screenshots the DishBook before/after videos were made from
assets/dishbook-after/  (source material only, not used by the page)
```

Plain HTML, CSS and JavaScript: no framework and no build step. Edit a file, refresh, done.

## Page sections

1. **Hero:** name, Access Pass badge, and buttons for *See my work*, *Say hi* and *Resume*.
2. **About ("Hey, I'm Brynlee"):** intro, a two-polaroid pinboard and a `user_profile.json` card.
3. **Why work with me?**
4. **Things I've made:**
   - *Code & engineering:* featured **MartyPop** and **DishBook** (with a Before / After video
     toggle); full row **Learning Management System** (with Admin / Professor / Student video
     buttons); then, most significant first, Bone Anatomy Study App and Snake Game + Web Server,
     and behind *Show more projects*: Spreadsheet App, Chat Server, Insurance Cost Analysis,
     CMS Profile Page, Square Matching, Image Panel.
   - *UX & design:* Group Schedule Management App, Restaurant Menu Design.
5. **Where I've clocked in:** UIT web accessibility internship, Bridge Financial.
6. **Toolbox:** web + data, code, design + a11y, plus the Google UX certificate.
7. **Contact:** email, LinkedIn, GitHub and Resume.

## Images and videos

Every media placeholder is a **slot** (`<div class="slot" data-slot="name">`). Put a file in
`assets/images/` and the slot fills itself; no other code changes.

- Formats: `.mp4` `.webm` `.gif` `.webp` `.png` `.jpg` `.jpeg`.
- Add `data-src="file.ext"` to the slot to load that exact file straight away instead of
  guessing extensions (faster). The file name can differ from the slot name.
- Videos play muted on a loop only while on screen, and work on iPhone/iPad (`playsinline`).
- `data-fit="cover"` keeps the card's 9:4 shape and crops the video to fill it; without it the
  slot takes the video's own shape.
- With *Reduce Motion* on, videos don't autoplay and show controls instead.

| Slot | File(s) in `assets/images/` | Where it shows up |
| --- | --- | --- |
| `profile` | `profile.webp` (also preloaded in `<head>`) | Access Pass photo in the hero |
| `campus` | `campus.webp` | big polaroid, "me, on campus" |
| `candid` | `candid.webp` | small polaroid, "always with matcha" |
| `martypop` | `martypop.mp4` | MartyPop featured card (blurred until launch) |
| `dishbook` | `dishbook.mp4`, `dishbook-before.mp4` | DishBook featured card (After / Before) |
| `lms` | `lms-admin.mp4`, `lms-professor.mp4`, `lms-student.mp4` | Learning Management System card |
| `anatomy` | `anatomy.mp4` | Bone Anatomy Study App card |
| `snake` | `snake.mp4` | Snake Game + Web Server card |
| `spreadsheet` | `spreadsheet.mp4` | Spreadsheet App card |
| `chat` | `chat.mp4` | Chat Server card |
| `insurance` | `insurance.webp` | Insurance Cost Analysis card |
| `cms-page` | `cms-page.mp4` | CMS Profile Page card |
| `bakeoff` | `bakeoff.mp4` | Square Matching card |
| `image-panel` | `image-panel.mp4` | Image Panel card |
| `schedule-app` | `schedule-app.mp4` (in a drawn phone frame) | Group Schedule Management App |
| `restaurant` | `restaurant.mp4` | Restaurant Menu Design card |

More detail on how each file was cropped and encoded is in
[assets/images/README.md](assets/images/README.md).

Tips: strip location data from phone photos before adding them, and keep videos small
(~600 to 1280px wide, no audio). For example:
`ffmpeg -i in.mov -an -vf scale=1280:-2,fps=30 -c:v libx264 -crf 28 -preset slow -movflags +faststart out.mp4`

### Video toggles

A group of buttons under (or over) a video switches between clips:

```html
<div class="compare" role="group" aria-label="..." data-compare="slot-name">
  <button type="button" aria-pressed="true"  data-video="clip-a.mp4" data-label="...">A</button>
  <button type="button" aria-pressed="false" data-video="clip-b.mp4" data-label="...">B</button>
</div>
```

The other clips preload as the card comes near the screen, and switching crossfades from one
video to the next so there is no blank flash. Add `compare-below` to the class to place the
buttons under the video instead of over its top-left corner.

## Updating the resume

Replace `assets/Daon_Ko_Resume.pdf` with the new PDF, keeping the same file name, and deploy.
The Hero and Contact buttons both point to it. Remember the file is public: leave the phone
number off the web version.

## Themes

Four themes, picked with the dots in the top bar (the choice is remembered per visitor):
**Cherry Soda** (default), **Night Garden**, **Persimmon Studio**, **Sakura Café**.

Each theme is a block of CSS variables at the top of `css/style.css`
(`html[data-theme="..."]`). Change a hex value there and the whole page follows.
`--v1`/`--v2`/`--v3` are the brighter colors used only for icons and sparkles.

## Effects

- **Scroll effects** (name drifts apart, badge swings, notes slap onto the board, cards get dealt,
  tickets print, keys type, XP bar fills) use CSS scroll-driven animations. Browsers that don't
  support them simply show the page without the motion. Full-row project cards stay still on purpose.
- Everything respects **Reduce Motion**: if a visitor has it turned on, animations are off.

## Responsive

Every change is checked at phone (~390px), tablet (~768px) and desktop (1280px+) widths, with no
sideways scrolling. Small project cards share one 9:4 media shape so cards in a row always match.

## Run it locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works, but slots and videos load best through a local server.
Note: this simple server can't stream video the way Safari expects, so test iPhone/iPad
playback on the deployed site.

## Deploy

The repository stays **private**, so the commit history is not public; only the built site is.
There is no build step: the host just serves the repository root as-is.

GitHub Pages only serves private repositories on paid GitHub plans, so the site is deployed
with a static host that can read a private repo (Cloudflare Pages, Netlify or Vercel all work
on their free plans):

1. Connect the host to this GitHub repository and allow access to it.
2. Settings: branch `main`, **no build command**, output / publish directory `/` (the root).
3. Add the custom domain in the host's dashboard and follow its DNS instructions at the
   domain registrar. HTTPS is issued automatically.
4. Every push to `main` redeploys the live site within a minute or two.

Switching over from GitHub Pages:

- Set up and check the new host first, then make the repo private
  (Settings → General → Danger Zone → Change visibility) and turn off GitHub Pages.
- `.nojekyll` only matters for GitHub Pages; it is harmless anywhere else.

## Credits

See [CREDITS.md](CREDITS.md).
