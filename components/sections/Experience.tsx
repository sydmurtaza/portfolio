'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { portfolioData } from '@/data/portfolio'
import { getToolIcon } from '@/utils/toolsIcons'
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi'

interface ExperienceProps {
  experienceImageRef?: React.RefObject<HTMLDivElement>
}

export default function Experience({ experienceImageRef: externalRef }: ExperienceProps) {
  const { experience, personal } = portfolioData
  const [imageError, setImageError] = useState(false)
  const [currentExperienceIndex, setCurrentExperienceIndex] = useState(0)
  const internalRef = useRef<HTMLDivElement>(null)
  const imageRef = externalRef || internalRef

  const handleNextExperience = () => {
    setCurrentExperienceIndex((prev) => (prev + 1) % experience.length)
  }

  const handlePrevExperience = () => {
    setCurrentExperienceIndex((prev) => (prev - 1 + experience.length) % experience.length)
  }

  return (
    <section id="experience" className="py-24 bg-brand-dark relative border-t border-brand-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          Experience
        </h2>

        <div className="space-y-12">
          {/* Display current experience */}
          {experience[currentExperienceIndex] && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Left: Profile Orb - Show for all items */}
              <div className="lg:col-span-1 flex justify-center lg:justify-start sticky top-24">
                <div
                  ref={imageRef}
                  className="relative w-56 h-56 md:w-72 md:h-72"
                  style={{ willChange: 'transform, opacity' }}
                >
                  {/* Circular mask + floating effect + glow */}
                  <div
                    className="w-full h-full rounded-full overflow-hidden relative 
                                shadow-[0_0_30px_rgba(65,90,119,0.4)] ring-4 ring-brand-accent/50 hover:ring-brand-light/70 
                                animate-floatImage transition-opacity duration-500 ease-in-out"
                    style={{ willChange: 'transform' }}
                  >
                    <div className="relative w-full h-full">
                      {!imageError ? (
                        <Image
                          key={currentExperienceIndex}
                          src={currentExperienceIndex === 0 ? '/uav-lab.jpg' : '/ptcl-image.png'}
                          alt={experience[currentExperienceIndex].organization}
                          width={288}
                          height={288}
                          className="w-full h-full object-cover rounded-full 
                                     filter brightness-105 contrast-110 saturate-125
                                     transition-opacity duration-500"
                          priority
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <div className="w-full h-full bg-brand-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-brand-light text-4xl font-bold">
                            {personal.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    {/* Subtle highlight overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-light/5 pointer-events-none rounded-full" />
                  </div>
                </div>
              </div>

              {/* Right: Company Details */}
              <div className="lg:col-span-2">
                <div
                  className="bg-brand-section/80 backdrop-blur-sm border-l-4 border-brand-accent rounded-2xl shadow-premium p-6 hover:shadow-glow hover:border-brand-accent/80 transition-all duration-300"
                >
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-brand-light mb-2">
                      {experience[currentExperienceIndex].title}
                    </h3>
                    <p className="text-xl text-brand-light font-semibold mb-3">
                      {experience[currentExperienceIndex].organization}
                    </p>
                    <div className="flex flex-wrap gap-4 text-brand-light text-sm font-medium">
                      <span>{experience[currentExperienceIndex].location}</span>
                      <span>•</span>
                      <span>{experience[currentExperienceIndex].duration}</span>
                      <span className="bg-brand-accent/30 border border-brand-accent/50 text-brand-light px-3 py-1 rounded-lg text-xs font-semibold">
                        {experience[currentExperienceIndex].type}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-bold text-brand-light mb-4 text-lg">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-3">
                      {experience[currentExperienceIndex].responsibilities.map((responsibility, idx) => {
                        // Split the responsibility into label and description
                        const parts = responsibility.split(': ')
                        const label = parts[0]
                        const description = parts.slice(1).join(': ')

                        return (
                          <li key={idx} className="flex items-start">
                            <span className="text-brand-accent mr-3 mt-1">▸</span>
                            <div className="flex-1">
                              <span className="text-brand-light font-bold">{label}:</span>
                              <span className="text-brand-subtitle ml-2">{description}</span>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {experience[currentExperienceIndex].achievements && experience[currentExperienceIndex].achievements.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-bold text-brand-light mb-3 text-lg">
                        Tools & Technologies
                      </h4>
                      <div className="flex flex-wrap gap-4">
                        {experience[currentExperienceIndex].achievements.map((tool, idx) => {
                          const IconComponent = getToolIcon(tool)
                          return (
                            <div
                              key={idx}
                              className="flex flex-col items-center justify-center p-3 rounded-lg bg-brand-accent/20 border border-brand-accent/50 hover:border-brand-accent/80 hover:bg-brand-accent/30 transition-all duration-300 group"
                              title={tool}
                            >
                              <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
                              <span className="text-xs text-brand-light font-medium mt-2 group-hover:text-brand-light transition-colors duration-300">
                                {tool}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Arrows */}
          {experience.length > 1 && (
            <div className="flex justify-center items-center gap-6 mt-8">
              <button
                onClick={handlePrevExperience}
                className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
                aria-label="Previous experience"
              >
                <FiChevronLeft className="w-6 h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
              </button>

              <div className="text-brand-light text-sm font-medium">
                {currentExperienceIndex + 1} / {experience.length}
              </div>

              <button
                onClick={handleNextExperience}
                className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
                aria-label="Next experience"
              >
                <FiChevronRight className="w-6 h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

