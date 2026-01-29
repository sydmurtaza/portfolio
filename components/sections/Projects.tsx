'use client'

import { useState } from 'react'
import Image from 'next/image'
import { portfolioData } from '@/data/portfolio'
import { getToolIcon } from '@/utils/toolsIcons'
import { FiExternalLink, FiFileText, FiChevronRight, FiChevronLeft, FiGithub } from 'react-icons/fi'

interface ProjectsProps {
  projectsImageRef?: React.RefObject<HTMLDivElement>
}

interface Project {
  id: number
  title: string
  problem?: string
  descriptionPoints?: string[]
  technologies: string[]
  github?: string
  image: string
}

export default function Projects({ projectsImageRef }: ProjectsProps) {
  const { projects } = portfolioData as { projects: Project[] }
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)
  const [imageError, setImageError] = useState(false)

  const handleNextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length)
    setImageError(false)
  }

  const handlePrevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length)
    setImageError(false)
  }

  const project = projects[currentProjectIndex]

  return (
    <section id="projects" className="py-24 bg-brand-dark relative border-t border-brand-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          Projects
        </h2>

        <div className="space-y-12">
          {/* Display current project */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left: Project Orb */}
            <div className="lg:col-span-1 flex justify-center lg:justify-start sticky top-24">
              <div
                ref={projectsImageRef}
                className="relative w-56 h-56 md:w-72 md:h-72"
                style={{ willChange: 'transform, opacity' }}
              >
                {/* Circular mask + floating effect + glow */}
                <div
                  className="w-full h-full rounded-full overflow-hidden relative 
                              shadow-[0_0_30px_rgba(65,90,119,0.4)] ring-4 ring-brand-accent/50 hover:ring-brand-light/70 
                              animate-floatImage transition-opacity duration-500 ease-in-out"
                >
                  <div className="relative w-full h-full">
                    {!imageError && project.image ? (
                      <Image
                        key={currentProjectIndex}
                        src={project.image}
                        alt={project.title}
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
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  {/* Subtle highlight overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-light/5 pointer-events-none rounded-full" />
                </div>
              </div>
            </div>

            {/* Right: Project Details */}
            <div className="lg:col-span-2">
              <div
                className="bg-brand-section/80 backdrop-blur-sm border-l-4 border-brand-accent rounded-2xl shadow-premium p-6 hover:shadow-glow hover:border-brand-accent/80 transition-all duration-300"
              >
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-brand-light mb-4 flex items-center gap-3">
                    {project.title}
                  </h3>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-brand-accent/5 border border-brand-accent/20">
                      <h4 className="font-bold text-brand-light mb-2 text-lg">
                        Description
                      </h4>
                      {project.descriptionPoints ? (
                        <ul className="space-y-2">
                          {project.descriptionPoints.map((point, idx) => {
                            const [label, ...descParts] = point.split(': ')
                            const description = descParts.join(': ')
                            return (
                              <li key={idx} className="flex items-start">
                                <span className="text-brand-accent mr-3 mt-1.5 text-xs">▸</span>
                                <div className="flex-1">
                                  {description ? (
                                    <>
                                      <span className="text-brand-light font-bold">{label}:</span>
                                      <span className="text-brand-subtitle ml-2">{description}</span>
                                    </>
                                  ) : (
                                    <span className="text-brand-subtitle leading-relaxed">{point}</span>
                                  )}
                                </div>
                              </li>
                            )
                          })}
                        </ul>
                      ) : project.problem ? (
                        <p className="text-brand-subtitle leading-relaxed">
                          {project.problem}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <h4 className="font-bold text-brand-light mb-3 text-lg">
                        Technologies & Tools
                      </h4>
                      <div className="flex flex-wrap gap-4">
                        {project.technologies.map((tech, index) => {
                          const IconComponent = getToolIcon(tech)
                          return (
                            <div
                              key={index}
                              className="flex flex-col items-center justify-center p-3 rounded-lg bg-brand-accent/20 border border-brand-accent/50 hover:border-brand-accent/80 hover:bg-brand-accent/30 transition-all duration-300 group min-w-[100px]"
                              title={tech}
                            >
                              <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
                              <span className="text-[10px] text-brand-light font-medium mt-2 group-hover:text-brand-light transition-colors duration-300 text-center uppercase tracking-wider">
                                {tech}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-8 border-t border-brand-accent/10">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent/10 border border-brand-accent/20 text-brand-light hover:bg-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300 group"
                    >
                      <FiGithub className="w-5 h-5 text-brand-accent group-hover:scale-110 transition-transform" />
                      <span className="font-semibold tracking-wide">View on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          {projects.length > 1 && (
            <div className="flex justify-center items-center gap-6 mt-8">
              <button
                onClick={handlePrevProject}
                className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
                aria-label="Previous project"
              >
                <FiChevronLeft className="w-6 h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
              </button>

              <div className="text-brand-light text-sm font-medium">
                {currentProjectIndex + 1} / {projects.length}
              </div>

              <button
                onClick={handleNextProject}
                className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
                aria-label="Next project"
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

