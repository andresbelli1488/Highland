# Highland Mushrooms 🍄

A full-stack website for [highlandmushrooms.com](https://highlandmushrooms.com) — a sustainably grown gourmet & medicinal mushroom farm in the Pacific Northwest.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: TypeScript
- **Runtime**: Node.js 20+

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page — hero, featured products, how it works, testimonials |
| `/products` | Shop page — all mushroom varieties with pricing |
| `/about` | About page — our story, team, farming process |
| `/contact` | Contact page — inquiry form with subject categories |

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products` | GET | Returns all products (supports `?category=` filter) |
| `/api/contact` | POST | Handles contact form submissions |

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```
