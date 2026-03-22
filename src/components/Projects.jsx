import React from 'react'

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management, payment integration, and analytics dashboard.',
    image: 'https://images.unsplash.com/photo-1460925895917-aef4faba2c3d?w=500&h=400&fit=crop',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    link: '#'
  },
  {
    id: 2,
    title: 'AI Chat Application',
    description: 'Real-time messaging platform with AI-powered suggestions, thread management, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
    tags: ['React', 'Firebase', 'OpenAI'],
    link: '#'
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Data visualization dashboard with real-time charts, customizable widgets, and export functionality.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop',
    tags: ['React', 'D3.js', 'Node.js'],
    link: '#'
  },
  {
    id: 4,
    title: 'Social Network App',
    description: 'Feature-rich social platform with feed, notifications, direct messaging, and user discovery algorithms.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
    tags: ['React Native', 'Firebase', 'Redux'],
    link: '#'
  },
  {
    id: 5,
    title: 'Task Management Tool',
    description: 'Collaborative task management with kanban boards, calendar view, time tracking, and team permissions.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=400&fit=crop',
    tags: ['Vue.js', 'MongoDB', 'Express'],
    link: '#'
  },
  {
    id: 6,
    title: 'Portfolio Generator',
    description: 'No-code tool for creating stunning portfolios. Drag-and-drop interface with pre-built templates.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop',
    tags: ['React', 'Tailwind', 'Vite'],
    link: '#'
  },
]

export default function Projects() {
  return (
    <section id="work" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Selected Work
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in full-stack development and modern design practices.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <a
              key={project.id}
              href={project.link}
              className="group h-full animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-full bg-white rounded-xl overflow-hidden shadow-md hover-lift border border-gray-100">
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-medium rounded-full border border-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
