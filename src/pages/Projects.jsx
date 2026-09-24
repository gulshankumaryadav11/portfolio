import { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Web Apps', 'AI/ML', 'Mobile', 'Other'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#F7F8F5] pt-[60px] pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">My Projects</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            Some of the projects I've worked on
          </h1>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-6"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full font-inter text-xs font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-[#B8F36B] text-[#07110F]'
                  : 'bg-[#173D32]/20 text-gray-300 hover:bg-[#173D32]/30'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#173D32] rounded-xl border border-[#173D32] shadow-sm overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative h-32 bg-gradient-to-br from-[#B8F36B] to-[#173D32] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect fill="%2317332B" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23B8F36B"%3EProject Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-white font-poppins font-semibold text-base mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 font-inter text-xs mb-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-[#B8F36B]/10 text-[#B8F36B] font-inter text-xs rounded-full border border-[#B8F36B]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#B8F36B] text-[#07110F] font-inter text-xs font-semibold rounded-lg hover:bg-[#B8F36B]/90 transition-all duration-200"
                  >
                    <FaExternalLinkAlt size={12} />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#07110F] text-white font-inter text-xs font-semibold rounded-lg hover:bg-[#07110F]/90 transition-all duration-200 border border-[#173D32]"
                  >
                    <FaGithub size={12} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
