# Academic Portfolio Website

A professional, scholarship-focused portfolio website designed for international scholarship applications, university admissions, and academic networking.

## Features

- **Professional Design**: Clean, minimal, academic-friendly design optimized for scholarship committees and admissions officers
- **Comprehensive Sections**: 
  - Hero section with value proposition
  - About Me with scholarship-focused narrative
  - Academic Profile with coursework and achievements
  - Projects & Research with structured presentation
  - Skills & Competencies organized by category
  - Experience & Leadership showcasing growth
  - Achievements & Certifications
  - Statement of Purpose summary
  - Document downloads (CV, transcripts, certificates)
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

2. Update your portfolio data:
   - Edit `data/portfolio.ts` with your personal information, academic background, projects, experience, achievements, and other details
   - Replace placeholder text with your actual content
   - Update social media links and contact information

3. Add your documents:
   - Place your CV as `public/documents/cv.pdf`
   - Place your transcript as `public/documents/transcript.pdf` (optional)
   - Add certificates as `public/documents/certificate1.pdf`, etc.
   - Update the file paths in `data/portfolio.ts` if needed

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
- Statement of Purpose content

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

When updating your portfolio content, keep in mind:

1. **Be Specific**: Use concrete examples and measurable outcomes
2. **Show Impact**: Focus on what you achieved, not just what you did
3. **Be Professional**: Maintain a formal, confident tone throughout
4. **Be Honest**: Only include verifiable achievements and experiences
5. **Be Concise**: Scholarship committees have limited time - be clear and direct
6. **Align with Goals**: Ensure content aligns with your scholarship application goals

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

