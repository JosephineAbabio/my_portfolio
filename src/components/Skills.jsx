import React from 'react'

const skillsData = [
  {
    category: 'Frontend',
    skills: ['React', 'Vue.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'GraphQL']
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'Docker', 'AWS', 'Figma', 'Webpack', 'REST APIs']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A comprehensive set of technical skills developed through years of hands-on experience.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className="animate-fadeInUp p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl hover:border-blue-200"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                {skillGroup.category}
              </h3>
              <div className="space-y-3">
                {skillGroup.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
