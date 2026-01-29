import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { portfolioData } from '@/data/portfolio'

export default function Footer() {
  const { personal } = portfolioData
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-[#1b263b] to-[#0d1b2a] text-[#e0e1dd] border-t border-[#415a77]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#e0e1dd]">Portfolio</h3>
            <p className="text-[#778da9] text-sm leading-relaxed">
              Personal Portfolio.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-[#e0e1dd]">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#about" className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:translate-x-1 inline-block">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:translate-x-1 inline-block">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:translate-x-1 inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-[#e0e1dd]">Connect</h3>
            <div className="flex space-x-4">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="h-6 w-6" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <FiGithub className="h-6 w-6" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-[#778da9] hover:text-[#e0e1dd] transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <FiMail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#415a77]/30 text-center text-sm text-[#778da9]">
          <p>&copy; {currentYear} {personal.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

