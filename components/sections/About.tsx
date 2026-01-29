import { portfolioData } from '@/data/portfolio'

export default function About() {
  const { about } = portfolioData

  return (
    <section id="about" className="py-24 bg-brand-dark border-t border-brand-accent/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          About Me
        </h2>

        <div className="space-y-10">
          <div className="bg-brand-section/80 backdrop-blur-sm rounded-2xl p-8 border border-brand-accent/30 shadow-lg hover:border-brand-accent/60 hover:shadow-xl transition-all duration-300">
            <p className="text-lg md:text-xl text-brand-light leading-relaxed">
              {about.introduction}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
