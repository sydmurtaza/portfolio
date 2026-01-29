import { portfolioData } from '@/data/portfolio'
import { FiAward, FiBook, FiFileText, FiStar } from 'react-icons/fi'

const iconMap: Record<string, any> = {
  Scholarship: FiAward,
  Award: FiStar,
  Competition: FiStar,
  Fellowship: FiBook,
  Certification: FiFileText,
}

export default function Achievements() {
  const { certifications } = portfolioData

  return (
    <section id="achievements" className="py-24 bg-brand-dark border-t border-brand-accent/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          Certifications
        </h2>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-brand-section/80 backdrop-blur-sm rounded-2xl shadow-premium border border-brand-accent/20 p-8 hover:shadow-glow hover:border-brand-accent/40 transition-all duration-300"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <FiFileText className="h-6 w-6 md:h-8 md:w-8 text-brand-accent mt-1" />
                    </div>
                    <div className="ml-5 flex-1">
                      <h4 className="text-xl font-bold text-brand-light mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-brand-subtitle text-sm mb-2">
                        {cert.issuer} • {cert.year}
                      </p>
                      {cert.credentialId && (
                        <p className="text-brand-subtitle text-xs mt-2">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-accent hover:text-brand-light text-sm mt-3 inline-block transition-colors duration-300 font-medium"
                        >
                          Verify Certificate →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

