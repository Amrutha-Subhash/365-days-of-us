# 365 Days of Us ♡

A little digital love letter, built with React + Vite.

```bash
npm install
npm run dev        # open the link it prints (usually http://localhost:5173)
npm run build      # produces /dist — upload that folder to any static host (Netlify, Vercel, GitHub Pages)
```

## Personalising it

**Everything personal lives in one file: `src/config.js`.** You never need to touch the components.
Save the file while `npm run dev` is running and the page updates instantly.

| What | Where in `src/config.js` |
| --- | --- |
| Anniversary date (live counter) | `startDate: "YYYY-MM-DD"` |
| Their name / your two cities | `recipientName`, `places` |
| Timeline | `timeline: [...]` |
| Polaroid gallery | `gallery: [...]` |
| Bucket list | `bucketList: [...]` |
| Final letter + signature | `letter`, `signature` |
| Heart-button messages | `sweetMessages` |
| Hidden secret note (the faint star) | `hiddenSurprise` |
| "One Reason I Love You" cards | `reasons`, `reasonsSection` |
| The 5 hidden hearts' messages | `secrets` |
| Handwritten lines between pages | `interludes` |
| Little notes (hero, diary, scrapbook) | `hero.note`, `timelineSection.diaryHeading` / `ending`, `gallerySection.scribbles` |
| Words after the letter is read | `letterSection.afterword`, `letterSection.heading` |
| Every heading / button label | the `...Section` objects, `welcome`, `hero`, `footer`, `nav` |

### Photos
Drop images into `public/photos/` using the names in the config
(`memory-01.jpg` … `memory-08.jpg`, `timeline-1.jpg` … `timeline-6.jpg`).
Until a file exists, a soft "our photo goes here" frame is shown, so nothing breaks.
Different name or format? Change the path in the config, e.g. `src: "/photos/beach.png"`.
Add more gallery photos by copying a line in `gallery`.

### Bucket list
Add a line in quotes to `bucketList`. Ticks are saved in the browser (localStorage).
You can also add items on the site itself. Those are stored in that browser only,
so put the permanent ones in the config. Ticks belong to each browser too, so each of you keeps your own progress.

### Letter
Edit the `letter` text. A blank line between paragraphs makes them fade in one by one.
