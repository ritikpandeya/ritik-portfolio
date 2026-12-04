# Ritik Pandey — Portfolio

A single-page portfolio built with React, Vite, JavaScript and plain CSS.
**All content lives in one file: `src/data/portfolio.js`.**

## 1. Install
Install [Node.js](https://nodejs.org) (version 18 or newer), then in this folder run:
```bash
npm install
```

## 2. Run locally
```bash
npm run dev      # opens a live-reloading site (usually http://localhost:5173)
npm run build    # creates the production build in /dist
npm run preview  # previews the production build
```

## 3. Edit name, bio, contact and social links
Open `src/data/portfolio.js`:
- `personal` — name, phone, email, hero text, availability note, footer tagline.
- `social` — GitHub and LinkedIn URLs.
- `about` — the About heading and paragraphs.

## 4. Add a project
In `projects`, copy an existing block and change the values:
```js
{
  id: 'my-new-project',          // must be unique
  name: 'My New Project',
  description: 'One or two honest sentences.',
  stack: ['React', 'Node.js'],
  features: ['Feature one', 'Feature two'],
  github: 'https://github.com/ritikpandeya/my-new-project',
  live: 'https://example.com',   // optional – delete this line if there is no live site
}
```
Only one project should have `featured: true` (the large flagship layout).

## 5. Edit or remove a project
Edit the values in its block, or delete the whole `{ ... },` block.

## 6. Add a certification
In `certifications`, copy a block. For a PDF use `href: '/certificates/your-file.pdf'`;
for an online credential use the full `https://...` URL.

## 7. Replace a certificate PDF
Put the PDF in `public/certificates/` using exactly these names (already linked):
- `social-networks.pdf`
- `privacy-and-security-online-social-media.pdf`

Replacing a file with the same name needs no code change.

## 8. Update skills
Edit the `skills` list in `portfolio.js`. Keep honest labels such as "(Basics)".

## 9. Change colours and fonts
Open `src/styles/tokens.css`. Change `--bg`, `--text`, `--accent` for colours and
`--font-sans` / `--font-serif` for fonts. If you pick new Google Fonts, also update the
`<link>` in `index.html`.

## 10. Deploy
**Netlify:** push the project to GitHub → Netlify → *Add new site → Import from Git* →
build command `npm run build`, publish directory `dist`.
**Vercel:** push to GitHub → Vercel → *Add New → Project* → import the repo
(framework: Vite is detected automatically).

## 11. Update the deployed site
Edit files, test with `npm run dev`, then:
```bash
git add .
git commit -m "Update portfolio"
git push
```
Netlify/Vercel rebuild and publish automatically.
