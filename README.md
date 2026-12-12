# Miguel Guarrochena - Portfolio Website

Interactive bilingual portfolio. The work is the main character.

## Features

- **Project selector**: accessible tabs (arrow keys, Home and End) with inline video demos
- **English and Spanish**: picked from the URL, the last choice or the browser language
- **Light and dark mode**: follows the system until the visitor chooses
- **Accessibility**: keyboard navigation, landmarks, AA contrast and reduced motion support
- **Static export**: ready for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Manual Build

```bash
npm run build
```

The static files will be generated in the `out` directory.

## Customization

- Texts: `src/content/en.ts` and `src/content/es.ts`
- Projects (links, images, videos, order): `src/content/projects.ts`
- Email, social links and resumes: `src/content/contact.ts`
- Colors and fonts: variables at the top of `src/app/globals.css` and `src/app/layout.tsx`

## Project Structure

```
src/
├── app/          # Layout, page, 404, global styles and social image
├── components/   # One component per section, plus Icon
├── content/      # Texts, projects and contact data
└── lib/ui.ts     # Shared state: language and selected project
```

## Technologies Used

- **Next.js 14** with App Router and static export
- **TypeScript**
- **Zustand** for shared UI state
- **Plain CSS**, no component library

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Miguel Guarrochena
