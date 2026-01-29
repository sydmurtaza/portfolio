'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

interface ScrollParallaxProps {
  heroImageRef: React.RefObject<HTMLDivElement>
  experienceImageRef: React.RefObject<HTMLDivElement>
  projectsImageRef: React.RefObject<HTMLDivElement>
}

export default function ScrollParallax({ heroImageRef, experienceImageRef, projectsImageRef }: ScrollParallaxProps) {
  useEffect(() => {
    // Only initialize after DOM is ready
    if (typeof window === 'undefined') return

    // Initialize Lenis FIRST for smooth scrolling
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    })

    // Lenis RAF loop
    let lastScrollY = 0
    const animate = (time: number) => {
      lenis.raf(time)
      lastScrollY = window.scrollY

      // Update parallax EVERY frame
      updateParallax(lastScrollY)

      requestAnimationFrame(animate)
    }

    const animationFrame = requestAnimationFrame(animate)

    // Parallax update function
    const updateParallax = (scrollY: number) => {
      const heroImage = heroImageRef.current
      const experienceImage = experienceImageRef.current
      const projectsImage = projectsImageRef.current

      // HERO IMAGE: Move up and fade out
      if (heroImage) {
        const moveUp = Math.min(scrollY * 0.5, 300)
        const opacity = Math.max(0, 1 - scrollY / 800)

        heroImage.style.transform = `translateY(-${moveUp}px) scale(${0.8 + opacity * 0.2})`
        heroImage.style.opacity = opacity.toString()
      }

      // EXPERIENCE IMAGE: Appear and move in
      if (experienceImage) {
        const appearStart = 600
        const appearProgress = Math.max(0, Math.min(1, (scrollY - appearStart) / 400))
        const moveUp = (1 - appearProgress) * 250

        experienceImage.style.transform = `translateY(${moveUp}px) scale(${0.7 + appearProgress * 0.3})`
        experienceImage.style.opacity = (appearProgress * 1).toString()
      }

      // PROJECTS IMAGE: Appear and move in (matches Experience logic but at a later scroll point)
      if (projectsImage) {
        // Find the relative scroll position for Projects section
        // Experience is around 600, Skills is after that, then Projects.
        // Let's estimate Projects starts appearing around 1800-2000
        const appearStart = 1800
        const appearProgress = Math.max(0, Math.min(1, (scrollY - appearStart) / 400))
        const moveUp = (1 - appearProgress) * 250

        projectsImage.style.transform = `translateY(${moveUp}px) scale(${0.7 + appearProgress * 0.3})`
        projectsImage.style.opacity = (appearProgress * 1).toString()
      }
    }

    // Fallback scroll listener for safety
    const handleScroll = () => {
      updateParallax(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrame)
      lenis.destroy()
    }
  }, [heroImageRef, experienceImageRef])

  return null
}
