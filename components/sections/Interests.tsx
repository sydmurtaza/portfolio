'use client'

import { portfolioData } from '@/data/portfolio'
import { FaShieldAlt, FaNetworkWired, FaCube, FaLink } from 'react-icons/fa'

export default function Interests() {
    const { interests } = portfolioData

    const getTechIcon = (tech: string) => {
        switch (tech.toLowerCase()) {
            case 'ethereum':
                return (
                    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                        <path d="M15.927 23.998l-7.062-4.18 7.062 9.914 7.062-9.914-7.062 4.18z" fill="#343434" />
                        <path d="M15.927 0l-7.062 11.626 7.062 3.223 7.062-3.223L15.927 0z" fill="#8C8C8C" />
                        <path d="M15.927 14.849l-7.062-3.223v8.192l7.062 4.18 7.062-4.18V11.626l-7.062 3.223z" fill="#3C3C3B" />
                        <path d="M15.927 14.849V0l7.062 11.626-7.062 3.223z" fill="#141414" />
                        <path d="M15.927 28.144V23.998l7.062-4.18-7.062 9.914z" fill="#141414" />
                        <path d="M15.927 14.849l7.062-3.223v8.192l-7.062-4.969z" fill="#343434" />
                        <path d="M15.927 14.849L8.865 11.626v8.192l7.062-4.969z" fill="#343434" />
                    </svg>
                )
            case 'bnb chain':
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                        <path d="M12 0l3.058 3.058L12 6.116l-3.058-3.058L12 0zM15.942 3.942l3.058 3.058-3.058 3.058-3.058-3.058 3.058-3.058zM8.058 3.942l3.058 3.058-3.058 3.058-3.058-3.058 3.058-3.058zM19.884 7.884L22.942 10.942l-3.058 3.058-3.058-3.058 3.058-3.058zM4.116 7.884l3.058 3.058-3.058 3.058L1.058 10.942l3.058-3.058zM15.942 11.826l3.058 3.058-3.058 3.058-3.058-3.058 3.058-3.058zM8.058 11.826l3.058 3.058-3.058 3.058-3.058-3.058 3.058-3.058zM12 15.768l3.058 3.058L12 21.884l-3.058-3.058 3.058-3.058z" fill="#F3BA2F" />
                    </svg>
                )
            case 'base':
                return (
                    <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                        <circle cx="50" cy="50" r="50" fill="#0052FF" />
                        <path d="M50 75C63.8071 75 75 63.8071 75 50C75 36.1929 63.8071 25 50 25C36.1929 25 25 36.1929 25 50C25 63.8071 36.1929 75 50 75Z" fill="white" />
                    </svg>
                )
            case 'solana':
                return (
                    <svg width="24" height="24" viewBox="0 0 397 311" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                        <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-54.3 54.3c-2.4 2.4-5.7 3.8-9.2 3.8H5.9c-5.8 0-8.7-7-4.6-11.1l63.3-64.3zm326.8-94.1c2.4-2.4 5.7-3.8 9.2-3.8H83.2c-5.8 0-8.7 7-4.6 11.1l54.3 54.3c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-54.3-54.3zM73.8 3.8h317.4c5.8 0 8.7 7 4.6 11.1l-54.3 54.3c-2.4 2.4-5.7 3.8-9.2 3.8H14.9c-5.8 0-8.7-7-4.6-11.1L64.6 7.6c2.4-2.4 5.7-3.8 9.2-3.8z" fill="url(#solana_gradient)" />
                        <defs>
                            <linearGradient id="solana_gradient" x1="391.1" y1="300.2" x2="11.4" y2="10.9" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#00FFA3" />
                                <stop offset="1" stopColor="#DC1FFF" />
                            </linearGradient>
                        </defs>
                    </svg>
                )
            default:
                return <FaCube className="w-6 h-6" />
        }
    }

    return (
        <section id="interests" className="py-24 bg-brand-dark-alt relative border-t border-brand-accent/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-12 text-center tracking-tight">
                    {interests.title}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side: Description and Tech Chips */}
                    <div className="space-y-8">
                        <p className="text-brand-subtitle text-lg leading-relaxed">
                            {interests.description}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            {interests.technologies.map((tech, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 px-5 py-3 rounded-xl bg-brand-accent/10 border border-brand-accent/20 hover:border-brand-accent/40 transition-all duration-300"
                                >
                                    <span className="text-brand-accent">
                                        {getTechIcon(tech)}
                                    </span>
                                    <span className="text-brand-light font-semibold uppercase tracking-wider text-sm">
                                        {tech}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Community Involvement */}
                    <div className="bg-brand-section/50 backdrop-blur-sm border-l-4 border-brand-accent rounded-2xl shadow-premium p-8 hover:shadow-glow transition-all duration-300">
                        <h3 className="text-2xl font-bold text-brand-light mb-6 flex items-center gap-3">
                            <FaLink className="text-brand-accent w-5 h-5" />
                            Community Presence
                        </h3>

                        <div className="space-y-6">
                            {interests.communities.map((community, index) => (
                                <div key={index} className="space-y-3">
                                    <h4 className="text-xl font-bold text-brand-accent">
                                        {community.name}
                                    </h4>
                                    <p className="text-brand-subtitle leading-relaxed">
                                        {community.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
