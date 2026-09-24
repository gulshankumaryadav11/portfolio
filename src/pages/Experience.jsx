import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

const iconMap = {
  ...FaIcons,
  ...SiIcons,
};

const Experience = () => {
  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent size={32} /> : null;
  };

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
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">Experience & Certifications</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            My internships, certifications and achievements
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Experience</h2>
            
            {experienceData.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm mb-4"
              >
                <h3 className="text-white font-poppins font-semibold text-base mb-1">
                  {exp.title}
                </h3>
                <p className="text-[#B8F36B] font-inter text-sm font-medium mb-2">
                  {exp.company}
                </p>
                <p className="text-gray-500 font-inter text-xs mb-2">
                  {exp.period}
                </p>
                <ul className="space-y-1">
                  {exp.responsibilities.map((resp, i) => (
                    <li className="text-gray-300 font-inter text-xs flex items-start">
                      <span className="text-[#B8F36B] mr-2">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Certifications</h2>
            
            <div className="space-y-3 mb-8">
              {experienceData.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-[#173D32] p-3 rounded-xl border border-[#173D32] shadow-sm flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-[#B8F36B]/10 rounded-lg flex items-center justify-center text-[#B8F36B]">
                    {getIcon(cert.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-poppins font-semibold text-sm">
                      {cert.name}
                    </h3>
                    <p className="text-gray-300 font-inter text-xs">
                      {cert.organization} • {cert.year}
                    </p>
                  </div>
                  <button className="px-3 py-1.5 bg-[#B8F36B]/10 text-[#B8F36B] font-inter text-xs font-medium rounded-lg hover:bg-[#B8F36B]/20 transition-all duration-200 border border-[#B8F36B]/20">
                    View Certificate
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Achievements Section */}
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Achievements</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {experienceData.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm text-center"
                >
                  <div className="font-poppins font-bold text-[#B8F36B] text-2xl mb-1">
                    {achievement.number}
                  </div>
                  <p className="text-white font-inter text-xs">
                    {achievement.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
