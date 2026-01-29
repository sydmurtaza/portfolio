# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Update Your Information

Edit `data/portfolio.ts` and replace all placeholder content with your actual information:

- **Personal Information**: Name, title, email, LinkedIn, GitHub
- **About Section**: Your academic background, research interests, career vision
- **Academic Profile**: Degree, university, GPA, coursework, honors
- **Projects**: Add your actual projects with details
- **Skills**: List your technical and soft skills
- **Experience**: Add your work experience, internships, research positions
- **Achievements**: List scholarships, awards, competitions
- **Certifications**: Add your certifications
- **Statement of Purpose**: Write your SOP summary

## Step 3: Add Documents

1. Place your CV as `public/documents/cv.pdf`
2. (Optional) Place your transcript as `public/documents/transcript.pdf`
3. (Optional) Add certificates as `public/documents/certificate1.pdf`, etc.

**Important**: Update the file paths in `data/portfolio.ts` → `downloads` section to match your file names.

## Step 4: Update Footer Links

Edit `components/Footer.tsx` and update:
- LinkedIn URL
- GitHub URL
- Email address

## Step 5: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your portfolio.

## Step 6: Customize (Optional)

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Fonts**: Modify font families in `tailwind.config.js`
- **Layout**: Adjust spacing and styling in individual component files

## Step 7: Build for Production

```bash
npm run build
npm start
```

## Content Writing Tips

When updating your content in `data/portfolio.ts`:

1. **Be Specific**: Use concrete numbers, dates, and measurable outcomes
2. **Show Impact**: Focus on what you achieved, not just what you did
3. **Be Professional**: Use formal, confident language
4. **Be Honest**: Only include verifiable information
5. **Be Concise**: Scholarship committees value clarity and brevity
6. **Align Goals**: Ensure content supports your scholarship application objectives

## Example Project Entry

```typescript
{
  id: 1,
  title: 'Machine Learning Model for Disease Prediction',
  problem: 'Early detection of chronic diseases can significantly improve patient outcomes, but current screening methods are time-consuming and expensive.',
  role: 'Led a team of 3 researchers to develop and validate a predictive model using patient data from 10,000+ medical records.',
  technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas'],
  methodologies: ['Supervised Learning', 'Cross-validation', 'Feature Engineering'],
  outcome: 'Achieved 87% accuracy in predicting disease onset 6 months in advance, with 92% sensitivity and 85% specificity.',
  impact: 'This research contributed to a published paper and has potential applications in preventive healthcare systems.',
  skills: ['Machine Learning', 'Data Analysis', 'Team Leadership', 'Research'],
  github: 'https://github.com/yourusername/disease-prediction',
  demo: '',
  publication: 'https://journal-link.com/paper',
}
```

## Need Help?

- Check the main README.md for detailed documentation
- Review Next.js documentation: https://nextjs.org/docs
- Review Tailwind CSS documentation: https://tailwindcss.com/docs

