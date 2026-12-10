# Northstar — Week 1 Core Repo Task

A responsive SaaS marketing landing page and small semantic UI component library built with Next.js 15 App Router, TypeScript, Tailwind CSS and ESLint.

## Included
- Responsive landing page for desktop, tablet and mobile
- Mobile navigation drawer
- Reusable `Button`, `Badge` and `Modal` components
- Accessible modal dialog (Escape key and backdrop close)
- Semantic HTML sections, navigation, buttons and links
- Strict TypeScript and ESLint configuration

## Prerequisites
- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

```text
app/
  globals.css       # Responsive styles and Tailwind directives
  layout.tsx        # Root layout and page metadata
  page.tsx          # Northstar landing page
components/
  ui.tsx            # Reusable Button, Badge and Modal
```

## UI component examples

```tsx
<Badge color="mint">A BETTER WAY TO WORK</Badge>
<Button onClick={() => setModalOpen(true)}>Get started</Button>
<Modal open={modalOpen} onClose={() => setModalOpen(false)} />
```

## Deployment
1. Push this project to a public GitHub repository named `kodebitx-web-week-1`.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings (`npm run build`).
4. Deploy and test the live URL on both mobile and desktop.

## Screenshots
Add desktop and mobile screenshots of your running website here before submitting.
