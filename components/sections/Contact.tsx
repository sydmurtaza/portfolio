'use client'

import { useState } from 'react'
import { portfolioData } from '@/data/portfolio'
import { FiMail, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi'

export default function Contact() {
  const { personal } = portfolioData
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // You'll need an Access Key from https://web3forms.com/ (It's free!)
      // Replace 'YOUR_ACCESS_KEY_HERE' with your real key
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '42171cc9-bb09-4a25-8781-e3a6068848fc', // Updated with provided key
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        console.error('Submission failed:', result)
      }
    } catch (error) {
      setStatus('error')
      console.error('Submission error:', error)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-24 bg-brand-dark border-t border-brand-accent/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-16 text-center tracking-tight">
          Contact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="bg-brand-section/80 backdrop-blur-sm rounded-2xl shadow-premium border border-brand-accent/20 p-8">
            <h3 className="text-2xl font-bold text-brand-light mb-6">
              Get in Touch
            </h3>
            <p className="text-brand-subtitle mb-8 leading-relaxed">
              I welcome inquiries from academic institutions, research collaborators and potential mentors. Please feel free to reach out
              through any of the following channels.
            </p>

            <div className="space-y-5">
              <a
                href={`mailto:${personal.email}`}
                className="group flex items-center text-brand-subtitle hover:text-brand-accent transition-all duration-300"
              >
                <FiMail className="h-6 w-6 mr-4 text-brand-accent group-hover:scale-110 transition-transform" />
                <span className="font-medium">{personal.email}</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center text-brand-subtitle hover:text-brand-accent transition-all duration-300"
              >
                <FiLinkedin className="h-6 w-6 mr-4 text-brand-accent group-hover:scale-110 transition-transform" />
                <span className="font-medium">LinkedIn Profile</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center text-brand-subtitle hover:text-brand-accent transition-all duration-300"
              >
                <FiGithub className="h-6 w-6 mr-4 text-brand-accent group-hover:scale-110 transition-transform" />
                <span className="font-medium">GitHub Profile</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-brand-section/80 backdrop-blur-sm rounded-2xl shadow-premium border border-brand-accent/20 p-8">
            <h3 className="text-2xl font-bold text-brand-light mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-brand-light mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-accent/30 rounded-lg text-brand-light placeholder-brand-subtitle focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-brand-light mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-accent/30 rounded-lg text-brand-light placeholder-brand-subtitle focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-brand-light mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-accent/30 rounded-lg text-brand-light placeholder-brand-subtitle focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                  placeholder="Message subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-brand-light mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-accent/30 rounded-lg text-brand-light placeholder-brand-subtitle focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full group inline-flex items-center justify-center px-8 py-4 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-accent/90 transition-all duration-300 shadow-premium hover:shadow-glow hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : (
                  <>
                    <FiSend className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-red-400 text-sm">
                  There was an error sending your message. Please try again or use email directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

