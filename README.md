# Case File #RPL2-014 — Farhan Aditya Portfolio

A portfolio website built with **Nuxt 3/4 + Vue**, styled as an open criminal
case file / detective dossier.

## Sections
1. **Profile** (`#profile`) — subject dossier with photo, bio, and skills as "known modus operandi"
2. **Projects** (`#projects`) — "Evidence Locker" with each project as a numbered exhibit
3. **Certificates** (`#certificates`) — "Certified Evidence" list of records/certifications
4. **Contact** (`#contact`) — "Tip Line" report form + direct contact channels

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Editing content

- **Profile facts, bio, and skills:** `app/components/ProfileSection.vue`
- **Projects:** edit the `evidence` array in `app/components/ProjectSection.vue`
- **Certificates:** edit the `records` array in `app/components/CertificateSection.vue`
- **Contact links:** edit the `channels` array in `app/components/ContactSection.vue`
- **Colors/fonts (design tokens):** `app/assets/css/main.css` (`:root` variables)
- **Profile photo:** replace `public/images/mugshot.jpg`

## Build for production

```bash
npm run build
node .output/server/index.mjs
```

or `npm run generate` for a static export.
