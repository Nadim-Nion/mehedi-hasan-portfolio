# Mehedi Hasan • Fisheries and aquaculture

Use Node.js 24 and pnpm 11. From this directory run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For a production build run `pnpm build`, then `pnpm preview`. Deploy the contents of dist to a static host such as Netlify. The included dist folder is already built. Serve over HTTP so PDF.js can load its worker.

## Editing

- src/main.tsx only mounts the app. Section and viewer components live in src/components. src/App.tsx composes the sections and manages the selected document.
- src/data/portfolio.ts stores navigation, experience, education, research, credentials, skills, gallery and email. Edit section prose in the corresponding component.
- src/hooks/useActiveSection.ts tracks the current section. Header owns the mobile menu and Gallery owns its filter and slide.
- src/components/PreviewDialog.tsx shares dialog controls and scroll locking across photos and PDFs.
- src/components/PDFViewer.tsx renders one page at a time. Enter a page number and press Enter or Go.
- src/style.css contains theme colors and responsive hero styles.
- public/0.pdf through 3.pdf are credentials with matching numbered thumbnails. Files 4 and 5 are research articles and 6 is a thesis abstract. Gallery IDs correspond to WebP filenames.
- Review permissions for photos, certificate scans and article distribution before deploying. Anything placed in public is downloadable. Keep personal IDs and unedited CVs outside this folder.
