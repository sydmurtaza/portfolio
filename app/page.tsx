'use client'

import { useRef } from 'react'
import Hero from '@/components/sections/Hero'
import Experience from '@/components/sections/Experience'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Interests from '@/components/sections/Interests'
import Achievements from '@/components/sections/Achievements'
import Contact from '@/components/sections/Contact'
import ScrollParallax from '@/components/ScrollParallax'

export default function Home() {
  const heroImageRef = useRef<HTMLDivElement>(null)
  const experienceImageRef = useRef<HTMLDivElement>(null)
  const projectsImageRef = useRef<HTMLDivElement>(null)

  return (
    <div className="min-h-screen">
      <ScrollParallax
        heroImageRef={heroImageRef}
        experienceImageRef={experienceImageRef}
        projectsImageRef={projectsImageRef}
      />
      <Hero heroImageRef={heroImageRef} />
      <Experience experienceImageRef={experienceImageRef} />
      <Skills />
      <Projects projectsImageRef={projectsImageRef} />
      <Interests />
      <Achievements />
      <Contact />
    </div>
  )
}

