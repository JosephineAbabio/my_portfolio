import React from 'react'
import { FaGithub, FaSnapchat, FaTiktok, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, label: 'GitHub', url: 'https://github.com/josephineababio', target: '_blank' },
    { icon: FaSnapchat, label: 'Snapchat', url: 'https://snapchat.com/add/luckypiedad', target: '_blank' },
    { icon: FaTiktok, label: 'TikTok', url: 'https://www.tiktok.com/@lucky_piedad', target: '_blank' },
    { icon: FaEnvelope, label: 'Email', url: 'mailto:josephineababio1@gmail.com', target: '_self' }
  ]

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                <span className="text-gray-900 font-bold text-lg">J</span>
              </div>
              <span className="font-bold text-xl">Jossy</span>
            </div>
            <p className="text-gray-300">Frontend Developer / Data Analyst</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Work</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Skills</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const IconComponent = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.target}
                    rel={link.target === '_blank' ? 'noopener noreferrer' : ''}
                    title={link.label}
                    className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 flex items-center justify-center text-lg transition-all hover:scale-110 shadow-lg"
                  >
                    <IconComponent className="text-white" size={20} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-700/30 pt-8">
          <p className="text-gray-300 text-center text-sm">
            © {currentYear} Jossy. All rights reserved. | Designed & developed with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
