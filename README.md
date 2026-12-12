# Cute Bears – Claw Machine · website

Promotion site for the Android game **Cute Bears – Claw Machine** by Bachduong Solutions, with the
Privacy Policy, Terms of Use and Support pages the Google Play listing links to.

Live: **https://bachduongsolutions.github.io/claw-machine/**

| Page | URL |
|---|---|
| Home | https://bachduongsolutions.github.io/claw-machine/ |
| Privacy Policy | https://bachduongsolutions.github.io/claw-machine/privacy/ |
| Terms of Use | https://bachduongsolutions.github.io/claw-machine/terms/ |
| Support | https://bachduongsolutions.github.io/claw-machine/support/ |

## Run locally
Needs [Hugo extended](https://gohugo.io/installation/) 0.172 or newer.
```bash
hugo server            # http://localhost:1313/claw-machine/
hugo --minify          # builds into public/
```

## Deploy
Every push to `main` runs `.github/workflows/hugo.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: **Settings ▸ Pages ▸ Build and deployment ▸ Source: GitHub Actions**.

## Edit
- `hugo.toml` ▸ `params`: app name, tagline, support email, and **`playUrl`**. Leave it empty while the game isn't
  live (the buttons say "Coming soon"), then paste the Google Play URL with UTM tags, for example
  `https://play.google.com/store/apps/details?id=com.pinetreestudio.cutebears&referrer=utm_source%3Dwebsite%26utm_medium%3Dbutton`.
- `content/privacy.md`, `content/terms.md`, `content/support.md`: legal and help pages. Update `updated:` in the
  front matter when you change them, and keep the Privacy Policy in step with the Play Console Data safety form.
- `data/machines.yaml`: the six machines (name, blurb, colours, plushies shown on hover).
- `layouts/index.html`: home page sections. `assets/css/main.css`: styles and animations (the hero claw is
  built from the game's claw sprites and animated in pure CSS, an 8 s loop). `assets/js/main.js`: scroll reveal,
  count-up, trailer autoplay.
- Images live in `static/img` (WebP), the trailer in `static/video`.

## Privacy of the site itself
No cookies, analytics, trackers or third-party requests: fonts, images and video are served from this repo.
Animations respect `prefers-reduced-motion`.

## Credits
Game art, characters, music and trailer © Bachduong Solutions, all rights reserved.
Fredoka font: SIL Open Font License (`static/fonts/Fredoka-OFL.txt`).
