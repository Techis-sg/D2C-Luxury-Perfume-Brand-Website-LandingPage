# MAISON D'ORPHÉE

An immersive D2C luxury perfume landing experience for **MAISON D'ORPHÉE**, a fictional haute parfumerie from Grasse.

The site blends editorial storytelling, interactive fragrance discovery, and a polished shopping flow in a warm, light luxury aesthetic.

## Highlights

- Cinematic hero with fragrance selection and direct add-to-cart actions
- Interactive scent pyramid with layered top, heart, and base notes
- 3D perfume bottle showcase powered by Three.js
- Four-step scent diagnostic that recommends a fragrance
- Product and subscription storytelling sections
- Responsive navigation, review marquee, sticky quiz prompt, and cart drawer
- Custom engraving, size selection, quantity controls, sample set, and cart totals
- Tabler icon system and Tailwind CSS styling

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Three.js
- Motion
- Tabler Icons
- Canvas Confetti
- clsx + tailwind-merge

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

The development server is available at `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |

## Project Structure

```text
src/
├── App.tsx                    # Main page composition and application state
├── main.tsx                   # React entry point
├── index.css                  # Tailwind import and global luxury styles
├── types.ts                   # Shared fragrance, cart, quiz, and review types
├── data/
│   └── fragranceData.ts        # Fragrance profiles, scent notes, quizzes, and reviews
├── components/
│   ├── HeroSection.tsx         # Main campaign hero and product selection
│   ├── NotesPyramidScroll.tsx  # Interactive fragrance note journey
│   ├── InteractiveBottle3D.tsx # Three.js bottle rendering
│   ├── ScentQuizModal.tsx      # Personalized scent diagnostic
│   ├── CartDrawer.tsx          # Shopping cart and checkout drawer
│   └── ...                     # Supporting landing-page sections
└── lib/
    └── utils.ts                # Shared utility helpers
```

## Application Flow

The root [`App`](src/App.tsx) owns the selected fragrance, quiz visibility, cart visibility, and cart items. The page is composed from focused sections, while [`fragranceData`](src/data/fragranceData.ts) supplies the catalog, scent pyramid, quiz content, and review data.

The cart is currently an in-memory client-side experience. Checkout is represented by a UI hook and can be connected to a commerce or payment provider later.

## Configuration

No environment variables are required for the current frontend experience.

The Vite config supports `DISABLE_HMR=true` for environments where file watching should be disabled.

## Notes

- External images and Google Fonts are loaded from remote services.
- The project currently uses a light, editorial luxury theme with custom CSS textures and Tailwind utilities.
- `npm run lint` is available for TypeScript validation, but the current project may require React type declarations to pass cleanly.
