'use client'

import { useState } from 'react'
import { portfolioData } from '@/data/portfolio'
import { getToolIcon } from '@/utils/toolsIcons'
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi'

export default function Skills() {
  const { skills } = portfolioData
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0)

  const skillCards = [
    { id: 2, title: 'Tools & Platforms', type: 'tools' },
    { id: 1, title: 'Technical Skills', type: 'technical' },
    { id: 3, title: 'Soft Skills', type: 'soft' },
  ]

  const handleNextSkill = () => {
    setCurrentSkillIndex((prev) => (prev + 1) % skillCards.length)
  }

  const handlePrevSkill = () => {
    setCurrentSkillIndex((prev) => (prev - 1 + skillCards.length) % skillCards.length)
  }

  const getCurrentSkillCard = () => {
    const card = skillCards[currentSkillIndex]

    switch (card.type) {
      case 'technical':
        return { title: card.title, icon: 'from-brand-accent to-brand-subtitle', content: skills.technical, isList: false, isTools: false }
      case 'tools':
        return { title: card.title, icon: 'from-brand-subtitle to-brand-light', content: skills.tools, isList: false, isTools: true }
      case 'soft':
        return { title: card.title, icon: 'from-brand-light to-brand-subtitle', content: skills.soft, isList: true, isTools: false }
      default:
        return null
    }
  }

  const currentCard = getCurrentSkillCard()

  return (
    <section id="skills" className="py-24 bg-brand-dark border-t border-brand-accent/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          Skills
        </h2>

        {/* Skill Card Display with Smooth Transition */}
        <div className="mb-12">
          <div className="bg-brand-section/80 backdrop-blur-sm rounded-2xl shadow-lg border border-brand-accent/30 p-8 hover:border-brand-accent/60 hover:shadow-xl transition-all duration-300 min-h-[480px] md:h-[480px] flex flex-col">
            <h3 className="text-2xl font-bold text-brand-light mb-6 flex items-center gap-2">
              <span className={`w-1 h-6 bg-gradient-to-b ${currentCard?.icon} rounded-full`}></span>
              {currentCard?.title}
            </h3>

            <div className="transition-opacity duration-500 flex-1 overflow-y-auto">
              {currentCard?.isList ? (
                // Soft skills with icons - sleek card layout
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(currentCard.content as string[]).map((skill: string, index: number) => {
                    const IconComponent = getToolIcon(skill)
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-brand-accent/10 to-brand-accent/5 border border-brand-accent/30 hover:border-brand-accent/60 hover:from-brand-accent/20 hover:to-brand-accent/10 transition-all duration-300 group"
                      >
                        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-lg bg-brand-accent/20 flex items-center justify-center group-hover:bg-brand-accent/30 transition-colors duration-300">
                          <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
                        </div>
                        <span className="text-brand-light/90 font-medium group-hover:text-brand-light transition-colors duration-300">
                          {skill}
                        </span>
                      </div>
                    )
                  })}
                </div>
              ) : currentCard?.isTools ? (
                // Tools format with icons - grid layout for compact display
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.isArray(currentCard.content) && (currentCard.content as { category: string; items: string[] }[]).map((item, index: number) => (
                    <div key={index}>
                      <h4 className="font-semibold text-brand-subtitle mb-2 text-sm uppercase tracking-wide">
                        {item.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.items.map((tool: string, toolIndex: number) => {
                          const IconComponent = getToolIcon(tool)
                          return (
                            <div
                              key={toolIndex}
                              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-accent/20 border border-brand-accent/50 hover:border-brand-accent/80 hover:bg-brand-accent/30 transition-all duration-300 group"
                              title={tool}
                            >
                              <IconComponent className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
                              <span className="text-xs text-brand-light font-medium group-hover:text-brand-light transition-colors duration-300">
                                {tool}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Category format for technical skills
                <div className="space-y-6">
                  {Array.isArray(currentCard?.content) && (currentCard?.content as { category: string; items: string[] }[]).map((item, index: number) => (
                    <div key={index}>
                      <h4 className="font-semibold text-brand-subtitle mb-3 text-lg">
                        {item.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.items.map((subItem: string, subIndex: number) => (
                          <span
                            key={subIndex}
                            className="bg-brand-accent/20 border border-brand-accent/50 text-brand-light px-4 py-2 rounded-lg text-sm font-medium hover:border-brand-accent/80 hover:bg-brand-accent/30 transition-all duration-300"
                          >
                            {subItem}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center gap-6">
          <button
            onClick={handlePrevSkill}
            className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
            aria-label="Previous skill"
          >
            <FiChevronLeft className="w-6 h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
          </button>

          <div className="text-brand-light text-sm font-medium">
            {currentSkillIndex + 1} / {skillCards.length}
          </div>

          <button
            onClick={handleNextSkill}
            className="p-3 rounded-full bg-brand-accent/20 border border-brand-accent/50 hover:bg-brand-accent/40 hover:border-brand-accent/80 transition-all duration-300 group"
            aria-label="Next skill"
          >
            <FiChevronRight className="w-6 h-6 text-brand-accent group-hover:text-brand-light transition-colors duration-300" />
          </button>
        </div>
      </div>
    </section>
  )
}

