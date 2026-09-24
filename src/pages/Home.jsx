import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Home = () => {
  const socialLinks = [
    { icon: FaGithub, href: '#', label: 'GitHub' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaEnvelope, href: 'mailto:gulshan@example.com', label: 'Email' },
  ];

  const stats = [
    { number: '100+', label: 'DSA Problems' },
    { number: '6+', label: 'Projects' },
    { number: '2+', label: 'Certifications' },
    { number: '∞', label: 'Curiosity' },
  ];

  return (
    <div className="min-h-screen bg-[#06100D] pt-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#B8F36B] font-inter text-sm md:text-base font-medium"
            >
              Hi, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-poppins font-bold text-white text-4xl md:text-[52px] lg:text-[56px] leading-[1.05] whitespace-nowrap"
            >
              Gulshan Kumar Yadav
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-300 font-inter text-base md:text-lg"
            >
              B.Tech CSE | 4th Year Student
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 font-inter text-sm md:text-base leading-relaxed max-w-[500px]"
            >
              Passionate about building scalable web applications, solving real-world problems and exploring new technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="px-5 py-2 bg-[#B8F36B] text-[#07110F] font-inter font-semibold rounded-lg hover:bg-[#B8F36B]/90 transition-all duration-200 hover:scale-105 text-sm"
              >
                View My Work
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2 border-2 border-[#B8F36B] text-[#B8F36B] font-inter font-semibold rounded-lg hover:bg-[#B8F36B]/10 transition-all duration-200 text-sm"
              >
                Contact Me
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex space-x-3"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 bg-[#173D32] rounded-full flex items-center justify-center text-gray-400 hover:text-[#B8F36B] hover:bg-[#B8F36B]/10 transition-all duration-200 hover:scale-110"
                >
                  <social.icon size={14} />
                </a>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="text-center p-2.5 bg-[#173D32] rounded-lg border border-[#173D32]/30"
                >
                  <div className="font-poppins font-bold text-[#B8F36B] text-lg md:text-xl">
                    {stat.number}
                  </div>
                  <div className="text-gray-300 font-inter text-[10px] mt-0.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="relative"
            >
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#B8F36B]/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#B8F36B]/10 rounded-full blur-2xl"></div>
              <div className="absolute top-8 -right-8 w-2 h-16 bg-[#B8F36B]/30 rounded-full rotate-12"></div>
              <div className="absolute bottom-12 -left-6 w-2 h-12 bg-[#B8F36B]/20 rounded-full -rotate-12"></div>
              
              {/* Profile Image */}
              <div className="relative w-[330px] h-[330px] md:w-[360px] md:h-[360px] lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden border-4 border-[#B8F36B]/30 bg-gradient-to-br from-[#B8F36B]/20 to-[#173D32]/20 shadow-2xl shadow-[#B8F36B]/10">
                <img
                  src="/images/profile.jpg"
                  alt="Gulshan Kumar Yadav - B.Tech CSE Student"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Crect fill="%2317332B" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23B8F36B"%3EProfile Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-[#173D32]/90 backdrop-blur-sm px-4 py-2 rounded-full border border-[#B8F36B]/30"
              >
                <p className="text-[#B8F36B] font-inter text-xs font-medium text-center">
                  Keep Learning
                  <br />
                  Keep Growing
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="flex justify-center pb-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
            className="w-6 h-10 border-2 border-[#B8F36B]/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-[#B8F36B] rounded-full"></div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
