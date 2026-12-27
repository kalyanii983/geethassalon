# Geethas Salon (client: Anbu, +91 93410 12120)

Requires Node 18, 20 or newer.

    npm install
    npm run dev
    npm run build

## Before showing or launching
- **Images are placeholder illustrations, not photographs.** Drop licensed photos into `public/images/` as `hero.jpg`, `hair-1.jpg` ... `makeup-3.jpg`; they replace the illustrations with no code changes.
- Service descriptions and About copy are sample text to confirm with the client.
- `npm install` and `npm run build` have not been run on this package yet.
- On hosting, route all paths to index.html (`public/_redirects` covers Netlify).

## Structure
- `src/pages` page views (Hair, Skin and Makeup share `Service.jsx`)
- `src/components` layout, motion helpers, horizontal scroll
- `src/data/site.js` contact details and service content
- `src/styles/index.css` Tailwind v4 theme and animations (no config file needed)
