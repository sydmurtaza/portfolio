'use client'

import { useEffect, useState } from 'react'

interface AnimatedNameProps {
  name: string
  className?: string
}

export default function AnimatedName({ name, className = '' }: AnimatedNameProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (displayedText.length < name.length) {
      const timer = setTimeout(() => {
        setDisplayedText(name.slice(0, displayedText.length + 1))
      }, 40)
      return () => clearTimeout(timer)
    } else if (displayedText.length === name.length && !isComplete) {
      setIsComplete(true)
    }
  }, [displayedText, name, isComplete])

  return (
    <h1 
      className={`${className} whitespace-nowrap`}
      aria-label={name}
    >
      {displayedText.split('').map((char, index) => {
        const isSpace = char === ' '
        
        return (
          <span
            key={index}
            className={`inline-block ${isComplete ? 'animate-nameGlow' : ''} ${isSpace ? 'w-2 md:w-3' : ''}`}
            style={{
              animationDelay: isComplete ? `${index * 0.08}s` : 'none',
            }}
          >
            {char}
          </span>
        )
      })}
      {!isComplete && (
        <span className="animate-pulse ml-1">|</span>
      )}
    </h1>
  )
}
