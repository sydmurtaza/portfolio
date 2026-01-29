'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { portfolioData } from '@/data/portfolio'
import { FiDownload, FiArrowRight, FiMail } from 'react-icons/fi'
import AnimatedName from '@/components/AnimatedName'
import CustomCursor from '@/components/CustomCursor'

interface HeroProps {
  heroImageRef?: React.RefObject<HTMLDivElement>
}

export default function Hero({ heroImageRef: externalRef }: HeroProps) {
  const { personal } = portfolioData
  const [imageError, setImageError] = useState(false)
  const internalRef = useRef<HTMLDivElement>(null)
  const imageRef = externalRef || internalRef

  return (
    <>
      <CustomCursor />
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center 
                   bg-brand-dark
                   overflow-hidden pt-16"
      >
        {/* Animated background orbs with color balance */}
        <div className="absolute inset-0 -z-0 overflow-hidden">
          <div
            className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-brand-accent/20 to-brand-subtitle/10 rounded-full blur-3xl animate-floatSlow"
            style={{ willChange: 'transform, opacity' }}
          />
          <div
            className="absolute bottom-32 right-24 w-96 h-96 bg-gradient-to-br from-brand-subtitle/15 to-brand-accent/10 rounded-full blur-3xl animate-floatReverse"
            style={{ willChange: 'transform, opacity' }}
          />
          <div
            className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-br from-brand-section/30 to-brand-accent/10 rounded-full blur-2xl animate-floatDiagonal"
            style={{ willChange: 'transform, opacity' }}
          />
        </div>

        {/* Hero content: Text + Image */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col-reverse lg:flex-row items-center gap-12">

          {/* Left: Text */}
          <div className="text-center lg:text-left flex-1">
            <AnimatedName
              name={personal.name}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-light mb-6"
            />
            <p className="text-xl md:text-2xl text-brand-light mb-8 font-medium">
              {personal.title}
            </p>
            <p className="text-lg md:text-xl text-brand-subtitle max-w-3xl mb-12 leading-relaxed">
              {personal.valueProposition}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">


              <a
                href="#projects"
                className="cursor-pointer inline-flex items-center px-8 py-3 
                         border-2 border-brand-accent text-brand-light
                         font-medium rounded-md hover:bg-brand-accent/20 hover:border-brand-subtitle transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/30"
              >
                View Projects
                <FiArrowRight className="ml-2 h-5 w-5" />
              </a>

              <a
                href="#contact"
                className="cursor-pointer inline-flex items-center px-8 py-3 
                         bg-gradient-to-r from-brand-light to-brand-accent text-white font-medium rounded-md
                         hover:shadow-lg hover:shadow-brand-subtitle/50 transition-all duration-300 transform hover:scale-105"
              >
                Contact Me
                <FiMail className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex-1 relative">
            <div
              ref={imageRef}
              className="relative w-64 h-64 md:w-80 md:h-80 mx-auto lg:mx-0 transition-all duration-100"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Circular mask + floating effect + glow */}
              <div
                className="w-full h-full rounded-full overflow-hidden relative 
                          shadow-[0_0_30px_rgba(65,90,119,0.4)] ring-4 ring-brand-accent/50 hover:ring-brand-light/70 
                          animate-floatImage"
                style={{ willChange: 'transform' }}
              >
                <div className="relative w-full h-full">
                  {!imageError ? (
                    <Image
                      src="/Profile-picture.jpeg"
                      alt={personal.name}
                      width={320}
                      height={320}
                      className="w-full h-full object-cover rounded-full 
                               filter brightness-105 contrast-110 saturate-125"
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

        </div>
      </section>
    </>
  )
}
