# TPI Class of 2026 Convocation Poster Maker

A free Next.js poster generator for The Polytechnic, Ibadan. Graduands upload a portrait, enter their name/course, adjust crop, preview, and download a PNG. Portrait processing happens locally in the browser.

## Run locally
1. Install Node.js 18.17 or later.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the framework preset as Next.js and click **Deploy**.

## Branding note
The supplied TPI branding reference image is included at `public/tpi-branding-reference.jpg`. The current canvas uses cropped portions of that supplied composite as temporary visual emblems. For an official public release, replace this with separate, high-resolution transparent PNG/SVG files for the approved Polytechnic crest and 41st Convocation badge, and verify the Vice-Chancellor/signature wording with the institution. The KWASU sample was used only as layout inspiration; its marks are not included.

## Important
This is a starter implementation. The supplied composite artwork has a background and is not a clean transparent logo file, so the emblem crops may need refinement using official standalone artwork.
