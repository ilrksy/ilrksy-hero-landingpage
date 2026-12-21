# Velorah

A single-screen hero study that sets large serif type over a looping video. The page tests how much of a moving image can stay visible while the headline remains legible.

**Vite · React · TypeScript**

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. The background video loads remotely. Check the crop in portrait and landscape orientations.

## Where to make changes

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Video source, navigation labels and headline |
| [`src/components/ui/button.tsx`](src/components/ui/button.tsx) | Button styles |
| [`index.html`](index.html) | Document title and metadata |

Run `npm run build` to generate the production files in `dist/`.
