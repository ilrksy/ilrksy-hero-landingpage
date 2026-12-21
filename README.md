<div align="center">
<a name="readme-top"></a>

![Velorah](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# Velorah

A single-screen hero study that sets large serif type over a looping video. The page tests how much of a moving image can stay visible while the headline remains legible.

[Quick start](#quick-start)  ·  [Walkthrough](#walkthrough)  ·  [Source guide](#source-guide)  ·  [Production build](#production-build)

[Visit website](https://ilrksy-hero-landingpage.vercel.app) · [Portfolio](https://ilrksy.com/)

<kbd>Vite</kbd> <kbd>React</kbd> <kbd>TypeScript</kbd>

</div>

<!-- tour -->
## Preview

[![Velorah](./tour.png)](./sample.mp4)

[Watch the sample video](./sample.mp4) · [Open the full preview](./tour.png)

Local preview with external requests blocked. Remote media and account data may be absent.

### How to use this project

1. Open the scene in landscape and let the remote background load.
2. Select View full scene to inspect the uncropped composition.
3. Press Escape to return, then compare the heading at phone width.

<!-- /tour -->

---

## Quick start

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal.

## Walkthrough

The background video loads remotely. Check the crop in portrait and landscape orientations.

## Source guide

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Video source, navigation labels and headline |
| [`src/components/ui/button.tsx`](src/components/ui/button.tsx) | Button styles |
| [`index.html`](index.html) | Document title and metadata |

## Production build

Run `npm run build` to generate the production files in `dist/`.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>
