// Site-wide switches, read on the server at build time (and on every request in `next dev`).
//
// COMING_SOON=true  -> every URL shows the "coming soon" page (components/ComingSoon.tsx).
// COMING_SOON unset / false -> the full website.
//
// Where to set it:
// - Local:         .env.local  ->  COMING_SOON=true   (restart `npm run dev` if it doesn't pick it up)
// - Netlify:       Site configuration -> Environment variables -> COMING_SOON, then trigger a new deploy
// - GitHub Pages:  repo Settings -> Secrets and variables -> Actions -> Variables -> COMING_SOON, then re-run the workflow
// The site is built ahead of time, so a change only takes effect after the next build/deploy.
export const comingSoon = ["true", "1", "on", "yes"].includes((process.env.COMING_SOON ?? "").trim().toLowerCase());
