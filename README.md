# GigCodeAfrica Portfolio

The official website for [GigCodeAfrica](https://github.com/jerryalex2018/portfolio-to-go), a Kenyan software startup building practical digital products for businesses, institutions and communities across Africa.

The site presents the company's products and services, shares the founder's story, and provides a contact form for enquiries.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React and TypeScript
- Tailwind CSS v4
- [Zod](https://zod.dev) for shared validation schemas
- `next-themes` for light and dark mode
- Self-hosted fonts via `next/font/local` (Inter, Space Grotesk, JetBrains Mono)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates as you edit files.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npx tsc --noEmit` | Type-check the project without emitting files |

## Project Structure

```
src/
  app/          Routes, layouts, global styles
  components/   Layout, UI, product and home components
  content/      Product content (16 entries)
  lib/          Utilities, site config and data access
  providers/    Theme provider
  schemas/      Zod schemas and inferred types
public/
  brand/        Logo files
  images/       Photos and other images
```

## Editing Content

- **Site details** (name, phone, email, logo, photo): `src/lib/site.ts`
- **Products**: `src/content/products.ts`. All product data is read through `src/lib/products.ts`.
- **Colours and fonts**: `src/app/globals.css`

## Deployment

The site is deployed on [Vercel](https://vercel.com). Every push to `main` triggers a production deployment, and pushes to other branches create preview deployments.

Set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings to the live URL once it is known. It is used for the sitemap, robots file and Open Graph tags.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)