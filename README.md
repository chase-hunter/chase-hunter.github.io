# chasemhunter.com

Personal site built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.

The previous Hugo site is preserved on the `hugo-legacy` branch.

## Develop

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

- `src/content/` posts (projects and thoughts). Each post's `url` front matter sets its path.
- `src/components/AsciiHands.astro` home page hero: ASCII hands that touch and become a rotating DNA helix (data in `src/data/hands.json`).
- `src/data/paints.ts` paint list and the default paint and theme.
- `src/components/LookInit.astro` / `LookControls.astro` theme and paint system.
- `src/components/Terminal.astro` PowerShell navigation (press backtick).
- `src/components/Keyboard.astro` 3D dance! keyboard on the Projects page.
- `src/components/CareerClimb.astro` stage profile timeline on the About page. Edit `stages` for the copy.
- `src/components/Gamepad.astro` controller navigation.
- `src/components/AccessSplash.astro` first-visit access evaluation.

