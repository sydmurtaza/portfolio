# Portfolio Website

A professional portfolio website designed for personal branding and skills showcasing.

## Features

- **Professional Design**: Clean, minimal, academic-friendly design.
- **Comprehensive Sections**: 
  - Hero section with value proposition
  - Projects & Research with structured presentation
  - Skills & Competencies organized by category
  - Achievements & Certifications
  - Professional contact section
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Accessibility**: WCAG-compliant with proper semantic HTML and ARIA labels
- **SEO Optimized**: Meta tags and structured content for search engines
- **Fast Performance**: Built with Next.js for optimal loading speeds

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Updating Content

All content is managed through `data/portfolio.ts`. Update this file with your:
- Personal information
- Academic background
- Projects and research
- Skills and competencies
- Work experience
- Achievements and certifications

### Styling

The design uses a neutral, professional color palette defined in `tailwind.config.js`. You can customize:
- Colors in the `primary` color scale
- Fonts in the `fontFamily` section
- Spacing and layout in individual components

### Adding Sections

To add new sections:
1. Create a new component in `components/sections/`
2. Add the section to `app/page.tsx`
3. Add navigation link in `components/Navigation.tsx`

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This portfolio can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages** (with static export)
- Any hosting service that supports Node.js

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and deploy

## Content Guidelines

## Accessibility

The website includes:
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images (add when including images)
- Proper heading hierarchy

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for personal use. Feel free to customize it for your own portfolio.

## Support

For questions or issues, please refer to the Next.js documentation or create an issue in your repository.

---

**Note**: Remember to update all placeholder content in `data/portfolio.ts` before deploying your portfolio. The current content is template text and should be replaced with your actual information.

