import React, { useState } from 'react'
import { FaEnvelope, FaGithub, FaTiktok } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Let's Work Together
          </h2>
          <p className="text-gray-600 text-lg">
            Have a project in mind? I'd love to hear about it. Get in touch and let's create something amazing.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: FaEnvelope, label: 'Email', href: 'mailto:josephineababio1@gmail.com', displayText: 'josephineababio1@gmail.com', target: '_self' },
            { icon: FaGithub, label: 'GitHub', href: 'https://github.com/josephineababio', displayText: 'github.com/josephineababio', target: '_blank' },
            { icon: FaTiktok, label: 'TikTok', href: 'https://www.tiktok.com/@lucky_piedad', displayText: '@lucky_piedad', target: '_blank' }
          ].map((contact) => {
            const IconComponent = contact.icon
            return (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.target}
                rel={contact.target === '_blank' ? 'noopener noreferrer' : ''}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 hover:shadow-lg hover:border-blue-200 hover:bg-gradient-to-br hover:from-blue-100 hover:to-purple-100 transition-all block group cursor-pointer"
              >
                <div className="text-5xl mb-3 text-blue-600 group-hover:scale-110 transition-transform">
                  <IconComponent />
                </div>
                <h3 className="font-semibold text-blue-600 mb-1 group-hover:text-blue-700">{contact.label}</h3>
                <p className="text-gray-600 text-sm group-hover:text-gray-700">{contact.displayText}</p>
              </a>
            )
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 hover-lift shadow-lg"
            >
              Send Message
            </button>

            {/* Success Message */}
            {submitted && (
              <div className="p-4 bg-green-50 border border-green-300 rounded-lg text-green-700 text-center animate-fadeInUp font-semibold">
                ✓ Thanks for reaching out! I'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
