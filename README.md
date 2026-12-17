# Malik Abid Ali Awan – Portfolio

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

- `src/app/(site)` – routes, layout and metadata
- `src/components/<name>` – one folder per component
- `src/components/home/Home.tsx` – section order; sections are in `home/sections`
- `src/content` – all text: `home.ts`, `header.ts` (menu), `site.ts` (name, email, LinkedIn)
- `public/images/home` – portrait and background pattern
- `public/images/projects` – your project images

## Adding a project image

1. Put the file in `public/images/projects`.
2. In `src/content/home.ts`, add `{ title: "...", image: "/images/projects/file.jpg" }` to a group. Add `href` to link to a live project.
