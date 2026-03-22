import React from 'react'
import { FaGithub, FaTiktok, FaEnvelope } from 'react-icons/fa'
import { images } from '../config/images'

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10" />
      
      {/* Subtle animated orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slideInRight">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full border border-blue-200 w-fit">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-blue-700">Available for Projects</span>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-4">
                Hello, I'm <span className="gradient-text">Jossy</span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 font-light">
                Frontend Developer / Data Analyst
              </p>
            </div>

            {/* Bio with accent */}
            <div className="space-y-4">
              <p className="text-gray-700 text-lg leading-relaxed max-w-lg">
                I'm a frontend developer passionate about building responsive, user-friendly web applications. 
                Combined with my data analytics expertise, I create solutions that are both beautiful and data-driven, 
                transforming complex information into actionable insights.
              </p>
          
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('work')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 shadow-lg hover-lift flex items-center justify-center gap-2 group"
              >
                View My Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get in Touch
              </button>
            </div>
          
          </div>

          {/* Right Image Section */}
          <div className="relative h-full min-h-[400px] lg:min-h-[450px]">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-3xl blur-2xl" />

            {/* Main Image Container */}
            <div className="relative h-full flex items-center justify-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              {/* Image Frame with border */}
              <div className="relative w-full max-w-sm h-80 lg:h-full lg:max-w-md">
                {/* Decorative border gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-0 p-1 hover:opacity-100 transition-opacity duration-500" />
                
                {/* Image wrapper */}
                <div className="relative w-full h-full bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                  <img
                    src={images.heroProfile}
                    alt="Jossy Profile"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Overlay accent */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Floating badge 1 - Top Right */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-float border border-blue-100" style={{ animationDelay: '0s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-lg">⚡</div>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">Fast</p>
                    <p className="text-gray-600">Performance</p>
                  </div>
                </div>
              </div>

              {/* Floating badge 2 - Bottom Left */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-4 animate-float border border-purple-100" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">🎨</div>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">Modern</p>
                    <p className="text-gray-600">Design</p>
                  </div>
                </div>
              </div>

              {/* Floating badge 3 - Right */}
              <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 bg-white rounded-2xl shadow-xl p-4 animate-float border border-pink-100" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-blue-500 flex items-center justify-center text-lg">💡</div>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">Creative</p>
                    <p className="text-gray-600">Solutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
