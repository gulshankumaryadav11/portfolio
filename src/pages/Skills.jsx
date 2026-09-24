import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

const iconMap = {
  ...FaIcons,
  ...SiIcons,
};

const Skills = () => {
  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent size={32} /> : null;
  };

  const categories = [
    { key: 'programmingLanguages', title: 'Programming Languages' },
    { key: 'frontend', title: 'Frontend Development' },
    { key: 'backend', title: 'Backend Development' },
    { key: 'databases', title: 'Databases' },
    { key: 'tools', title: 'Tools & Platforms' },
    { key: 'other', title: 'Other Skills' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F5] pt-[60px] pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">My Skills</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            Technologies & Tools I Work With
          </h1>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
            >
              <h2 className="text-[#B8F36B] font-poppins font-semibold text-base mb-3">
                {category.title}
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {skillsData[category.key].map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#07110F] p-3 rounded-lg border border-[#173D32] hover:border-[#B8F36B] transition-all duration-200"
                  >
                    <div className="text-[#B8F36B] mb-2">
                      {getIcon(skill.icon)}
                    </div>
                    <p className="text-white font-inter text-xs font-medium">
                      {skill.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
