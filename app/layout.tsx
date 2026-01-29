import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Syed Hussain Murtaza | Portfolio',
  description: 'Academic portfolio showcasing projects, skills, experience',
  authors: [{ name: 'Syed Hussain Murtaza' }],
  openGraph: {
    title: 'Syed Hussain Murtaza | Portfolio',
    description: 'Academic portfolio showcasing projects, skills, experience',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

