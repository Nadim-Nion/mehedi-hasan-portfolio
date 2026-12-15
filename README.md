# Mehedi Hasan | Fisheries & Aquaculture

A modern, responsive academic and professional portfolio website showcasing
Mehedi Hasan's academic background, professional experience, research
publications, certifications, technical expertise and fieldwork in fisheries
and aquaculture.

Built with React, TypeScript, Tailwind CSS and Vite, following clean code
practices and maintainable software architecture.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Software Design Principles](#software-design-principles)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Customization](#customization)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Testing Guidelines](#testing-guidelines)
- [Privacy and Security](#privacy-and-security)
- [Contact](#contact)

---

## Features

### Responsive Design

- Mobile-first responsive layout.
- Support for extra-small, small, medium, large and extra-large screens.
- Responsive navigation with a hamburger menu.
- Smooth scrolling and subtle animations.
- Active navigation section highlighting.

### Academic and Professional Profile

- Hero section with fieldwork photography.
- Personal introduction and research interests.
- Professional experience.
- Academic qualifications.
- Technical and research skills.

### Research and Publications

- Published journal articles.
- Undergraduate thesis abstract.
- Integrated PDF viewer.
- Downloadable research documents.
- Previous and next page navigation.
- Direct page number navigation.

### Certifications and Credentials

- Certificate thumbnail previews.
- Interactive document preview modal.
- Downloadable certificates.
- Professional training and leadership credentials.

### Interactive Gallery

- Category-based image filtering.
- Responsive image grid.
- Full-size image preview.
- Previous and next image navigation.
- Keyboard navigation support.
- Lazy-loaded images.

### Accessibility and Performance

- Semantic HTML elements.
- Keyboard-accessible controls.
- Reduced-motion support.
- Lazy-loaded PDF viewer.
- Optimized WebP images.
- Background scroll locking during modal previews.

---

## Technology Stack

| Technology     | Purpose                               |
| -------------- | ------------------------------------- |
| React 19       | Component-based user interface        |
| TypeScript     | Static typing and type safety         |
| Tailwind CSS 4 | Responsive styling and layout         |
| Vite 7         | Development server and build tooling  |
| pnpm 11        | Package management                    |
| Node.js 24     | Development runtime                   |
| PDF.js         | PDF rendering and document navigation |
| Lucide React   | Icons and visual elements             |
| Prettier       | Code formatting                       |
| Git            | Version control                       |

---

## Project Structure

```text
mehedi-hasan-portfolio/
├── public/
│   ├── *.pdf
│   ├── *-thumb.jpg
│   └── *.webp
│
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Background.tsx
│   │   ├── Contact.tsx
│   │   ├── Credentials.tsx
│   │   ├── Gallery.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── PDFViewer.tsx
│   │   ├── PreviewDialog.tsx
│   │   └── Research.tsx
│   │
│   ├── data/
│   │   └── portfolio.ts
│   │
│   ├── hooks/
│   │   └── useActiveSection.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── style.css
│
├── dist/
├── index.html
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Directory Responsibilities

| Directory / File  | Responsibility                                   |
| ----------------- | ------------------------------------------------ |
| `public/`         | Static images, certificates, thumbnails and PDFs |
| `src/components/` | Reusable UI and section components               |
| `src/data/`       | Centralized portfolio content and data           |
| `src/hooks/`      | Reusable React hooks                             |
| `src/App.tsx`     | Application composition and document selection   |
| `src/main.tsx`    | Application entry point                          |
| `src/style.css`   | Global styles, theme and animations              |
| `dist/`           | Production-ready build output                    |
| `vite.config.ts`  | Vite configuration                               |
| `tsconfig.json`   | TypeScript configuration                         |

---

## Software Design Principles

The project follows established software engineering principles to improve
readability, maintainability, scalability and code reuse.

| Principle                             | Implementation                                    |
| ------------------------------------- | ------------------------------------------------- |
| DRY — Don't Repeat Yourself           | Shared components and centralized data            |
| KISS — Keep It Simple, Stupid         | Simple component composition and state management |
| SoC — Separation of Concerns          | Separate UI, data, hooks and styling              |
| SRP — Single Responsibility Principle | Components with focused responsibilities          |
| YAGNI — You Aren't Gonna Need It      | Avoid unnecessary abstractions and dependencies   |
| Encapsulation                         | Component-specific state and behavior             |
| Reusability                           | Shared preview dialogs and document viewers       |
| Type Safety                           | TypeScript types and component props              |

### Architectural Guidelines

- Keep components focused on a single responsibility.
- Store portfolio records in the data directory.
- Extract reusable logic into custom hooks.
- Avoid unnecessary state and duplicated logic.
- Prefer composition over inheritance.
- Use meaningful variable and function names.
- Keep the application entry point minimal.
- Keep `App.tsx` in the root of the `src` directory.
- Place reusable UI components inside `src/components`.

---

## Prerequisites

Install the following software before running the project.

| Software | Recommended Version   |
| -------- | --------------------- |
| Node.js  | 24.x                  |
| pnpm     | 11.x                  |
| Git      | Recent stable version |

### Download

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### Install pnpm

```bash
npm install --global pnpm@11
```

### Verify Installation

```bash
node --version
pnpm --version
git --version
```

---

## Installation

### 1. Clone the Repository

Replace `<repository-url>` with the actual Git repository URL.

```bash
git clone <repository-url> mehedi-hasan-portfolio
```

### 2. Navigate to the Project Directory

```bash
cd mehedi-hasan-portfolio
```

If you downloaded the project as a ZIP file, extract it and open the
directory containing `package.json`.

### 3. Install Dependencies

```bash
pnpm install --frozen-lockfile
```

This installs the dependency versions recorded in the lockfile.

### 4. Start the Development Server

```bash
pnpm dev
```

Open the local URL displayed in your terminal.

The default Vite development URL is usually:

```text
http://localhost:5173
```

### 5. Stop the Development Server

Press `Ctrl + C` in the terminal.

---

## Available Scripts

| Command                          | Description                                        |
| -------------------------------- | -------------------------------------------------- |
| `pnpm install`                   | Install project dependencies                       |
| `pnpm install --frozen-lockfile` | Install dependencies using the existing lockfile   |
| `pnpm dev`                       | Start the development server                       |
| `pnpm build`                     | Check TypeScript and generate the production build |
| `pnpm preview`                   | Preview the production build locally               |
| `pnpm exec tsc --noEmit`         | Check TypeScript without generating output         |
| `pnpm exec prettier --check src` | Check source code formatting                       |
| `pnpm exec prettier --write src` | Format source code                                 |

---

## Customization

### Update Portfolio Information

Most portfolio information is centralized in the following file.

```text
src/data/portfolio.ts
```

You can update the following information from this file.

- Navigation items
- Professional experience
- Academic qualifications
- Technical skills
- Research publications
- Certifications and credentials
- Gallery images
- Contact email

### Add a New Certificate

Place the certificate PDF and its thumbnail inside the `public` directory.

```text
public/
├── new-certificate.pdf
└── new-certificate-thumb.jpg
```

Add a new object to the `credentials` array in `portfolio.ts`.

```typescript
{
  title: "Certificate Title",
  detail: "Issuing Organization · 2026",
  url: "new-certificate.pdf",
  thumbnail: "new-certificate-thumb.jpg",
}
```

### Add a New Research Publication

Place the research paper inside the `public` directory.

```text
public/
└── research-paper.pdf
```

Add a new object to the `publications` array.

```typescript
{
  title: "Research Publication Title",
  detail: "First author · Volume, Issue and Pages",
  label: "Journal article · 2026",
  journal: "Journal Name",
  url: "research-paper.pdf",
}
```

### Add a New Gallery Image

Place the optimized image inside the `public` directory.

```text
public/
└── field-research.webp
```

Add a new object to the `photos` array.

```typescript
{
  src: "field-research.webp",
  category: "Fieldwork",
  title: "Aquaculture Field Research",
}
```

### Update Styling

Modify the global stylesheet to customize the website's appearance.

```text
src/style.css
```

The stylesheet manages global typography, colors, animations and responsive
hero styles. Component-specific Tailwind classes are defined in the
corresponding TSX files.

### Asset Naming Guidelines

- Use lowercase filenames for new assets.
- Separate words using hyphens.
- Avoid unnecessary spaces and special characters.
- Prefer WebP for photographs.
- Use descriptive filenames.
- Match filename capitalization exactly.
- Generate lightweight thumbnails for certificates.

---

## Deployment

### Create a Production Build

```bash
pnpm build
```

The production-ready files will be generated inside the `dist` directory.

```text
dist/
├── assets/
├── index.html
├── *.pdf
├── *.jpg
└── *.webp
```

### Preview the Production Build

```bash
pnpm preview
```

The default preview URL is usually:

```text
http://localhost:4173
```

### Deploy to Netlify

#### Option 1 — Manual Deployment

1. Run `pnpm build`.
2. Sign in to [Netlify](https://www.netlify.com/).
3. Open the Netlify dashboard.
4. Create a new site or select an existing site.
5. Upload the generated `dist` directory through manual deployment.
6. Verify the deployed website.

#### Option 2 — Git-Based Deployment

1. Push the project to a Git repository.
2. Connect the repository to Netlify.
3. Configure the build settings.

| Configuration     | Value        |
| ----------------- | ------------ |
| Build command     | `pnpm build` |
| Publish directory | `dist`       |
| Node.js version   | `24`         |
| Package manager   | `pnpm`       |

4. Deploy the website.
5. Verify navigation, images, certificates and PDF previews.

> **Important:** Serve the website through HTTP or HTTPS. Opening
> `dist/index.html` directly from the filesystem may prevent PDF.js
> from loading its worker.

---

## Contributing

Contributions are welcome. Follow the guidelines below to maintain
consistent code quality and project architecture.

### 1. Fork the Repository

Fork the repository to your GitHub account if you do not have direct
write access.

### 2. Clone Your Fork

```bash
git clone <your-fork-url> mehedi-hasan-portfolio
cd mehedi-hasan-portfolio
```

### 3. Install Dependencies

```bash
pnpm install --frozen-lockfile
```

### 4. Create a New Branch

```bash
git switch -c feature/your-feature-name
```

#### Recommended Branch Naming Conventions

| Branch Type   | Example                         |
| ------------- | ------------------------------- |
| Feature       | `feature/gallery-filter`        |
| Bug fix       | `fix/pdf-preview`               |
| Refactoring   | `refactor/credential-component` |
| Documentation | `docs/update-readme`            |
| Performance   | `perf/image-optimization`       |
| Styling       | `style/mobile-navigation`       |

### 5. Implement Your Changes

Follow these development guidelines.

- Use TypeScript for all React components.
- Follow the existing project structure.
- Keep components small and reusable.
- Avoid unnecessary dependencies.
- Avoid using the `any` type whenever possible.
- Use meaningful names for variables, functions and components.
- Follow DRY, KISS, SoC and SRP principles.
- Maintain responsive behavior across screen sizes.
- Preserve accessibility and keyboard navigation.
- Optimize images before adding them.
- Update documentation when necessary.

### 6. Format and Validate Your Code

```bash
pnpm exec prettier --write src
pnpm exec tsc --noEmit
pnpm build
```

### 7. Review Changes

```bash
git status
git diff
```

### 8. Commit Your Changes

```bash
git add -p
git diff --cached
git commit -m "feat: improve gallery filtering"
```

Stage newly created files separately using `git add <file-path>`.

#### Recommended Commit Message Conventions

| Prefix     | Purpose                  |
| ---------- | ------------------------ |
| `feat`     | New functionality        |
| `fix`      | Bug fixes                |
| `docs`     | Documentation updates    |
| `style`    | Formatting and styling   |
| `refactor` | Code restructuring       |
| `perf`     | Performance improvements |
| `test`     | Testing improvements     |
| `chore`    | Maintenance tasks        |

### 9. Push Your Branch

```bash
git push -u origin feature/your-feature-name
```

### 10. Create a Pull Request

Open a pull request against the repository's default branch.

Include the following information.

- A descriptive pull request title.
- A summary of the changes.
- The reason for the changes.
- Screenshots for UI-related modifications.
- Testing steps and results.
- Any new dependencies.
- Related issue references, if applicable.

---

## Testing Guidelines

Before submitting a pull request, complete the following checks.

### Responsive Testing

| Screen Size | Test Width       |
| ----------- | ---------------- |
| Extra Small | 320px            |
| Small       | 640px            |
| Medium      | 768px            |
| Large       | 1024px           |
| Extra Large | 1280px           |
| Desktop     | 1440px and above |

### Functional Testing

- [ ] All navigation links work correctly.
- [ ] Mobile navigation opens and closes correctly.
- [ ] Active section highlighting works.
- [ ] All images load successfully.
- [ ] Certificate thumbnails display correctly.
- [ ] Certificate preview modals open and close.
- [ ] Research PDFs load successfully.
- [ ] Previous and next page navigation works.
- [ ] Page number navigation works.
- [ ] PDF downloads work correctly.
- [ ] Gallery category filters work.
- [ ] Gallery image navigation works.
- [ ] Keyboard navigation works.
- [ ] Background scrolling is restored after closing modals.
- [ ] Contact email link works correctly.

### Code Quality Testing

- [ ] TypeScript checks pass.
- [ ] Production build succeeds.
- [ ] Source code follows formatting conventions.
- [ ] No unnecessary dependencies are introduced.
- [ ] No unused imports or variables remain.
- [ ] No unexpected browser console errors occur.
- [ ] No horizontal overflow occurs on mobile devices.

---

## Privacy and Security

All files placed inside the `public` directory are publicly accessible
after deployment.

Avoid publishing sensitive personal information, including the following.

- National identification documents.
- Passport copies.
- Driving licences.
- Private residential addresses.
- Unredacted personal documents.
- Confidential organizational information.
- API keys and authentication credentials.

Review publication rights, photograph permissions and certificate
information before making assets publicly available.

---

## Contact

**Mehedi Hasan**

Fisheries & Aquaculture Professional  
Bangladesh

- **Email:** [mehedipstuhasan@gmail.com](mailto:mehedipstuhasan@gmail.com)
- **Research Interests:** Aquaculture, fish nutrition, aquatic health,
  water quality and sustainable fisheries management.

---

Built with React, TypeScript, Tailwind CSS and Vite.
