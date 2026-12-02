# Images & videos

Drop files here and they appear on the site automatically.
Name them exactly as below; any of `.mp4` `.webm` `.gif` `.webp` `.png` `.jpg` `.jpeg` works.
Videos play muted on a loop while on screen, and the slot takes the video's shape.

Speed tip: once a file is in, add `data-src="name.ext"` to its slot in index.html (e.g. `data-src="snake.mp4"`).
The page then loads that exact file instead of trying each extension in turn. If you change a file's
extension, update its `data-src` too, or the slot stays empty. `profile.webp` is also preloaded in the
`<head>`, so keep that link in sync if the profile photo's name changes.

- `profile` — Access Pass photo (hero)
- `campus` — big "me, on campus" polaroid (About; `campus.webp`, cropped from a phone photo with location data stripped)
- `candid` — small "always with matcha" polaroid next to it (About; `candid.webp`, same treatment)
- `martypop` — MartyPop featured card (`martypop.mp4`, Brynlee's own screen recording, bottom strip cropped to hide the Next.js dev badge, and heavily blurred so text can't be read before launch)
- `anatomy` — Bone Anatomy Study App card (`anatomy.mp4` in use)
- `schedule-app` — Group Schedule Management App card (`schedule-app.mp4`, shown in a phone frame via `data-frame="phone"` on the slot)
- `snake` — Snake Game card (`snake.mp4`; `data-fit="cover"` keeps the card's 230px height and crops to fill)
- `spreadsheet` — Spreadsheet App card (`spreadsheet.mp4`, cropped to the form + top rows; `data-fit="cover"`)
- `chat` — Chat Server card (`chat.mp4`, the two client windows cropped side by side; `data-fit="cover"`)
- `bakeoff` — Square Matching card (`bakeoff.mp4`, cropped to the play area without the key hints; `data-fit="cover"`)
- `image-panel` — Image Panel card (`image-panel.mp4`, bottom whitespace cropped off; slot takes the video's shape)
- `dishbook` — DishBook card
- `restaurant` — Restaurant Menu Design card (`restaurant.mp4`, a slow scroll through the two Figma pages rendered from the PDFs; `data-fit="cover"`)
- `cms-page` — CMS Profile Page card (`cms-page.mp4`, a scroll down a headless-browser screenshot of the live page, since the page may be deleted; `data-fit="cover"`)
- `insurance` — Insurance Cost Analysis card (`insurance.webp`, the Charges vs. Age scatterplot and correlation matrix taken from the analysis PDF, side by side on white)
- `lms` — Learning Management System card: three role clips, `lms-admin.mp4` (loads first), `lms-professor.mp4` and `lms-student.mp4`, switched by the Admin / Professor / Student buttons under the video. Each is cropped to 9:4, sped up 1.25x and labeled by role; the student clip is trimmed after enrolling; `data-fit="cover"`

Tip: keep videos small. Re-encode screen recordings to ~600px wide with no audio, e.g.
`ffmpeg -i in.mov -an -vf scale=600:-2,fps=30 -c:v libx264 -crf 26 -preset slow -movflags +faststart out.mp4`
