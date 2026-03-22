import React from 'react'

export default function Featured() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="animate-fadeInUp rounded-2xl overflow-hidden shadow-2xl hover-lift order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop"
              alt="Featured project"
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Content */}
          <div className="animate-slideInRight order-1 md:order-2">
            <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Featured Project</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Modern Web Design System
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              A comprehensive design system built with React and Tailwind CSS, featuring reusable components, 
              robust patterns, and extensive documentation. Increased development velocity by 40% across 5 teams.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['React', 'Tailwind CSS', 'TypeScript', 'Figma'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 hover-lift"
            >
              View Case Study
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
