import { motion } from 'framer-motion';

const Resume = () => {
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
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">My Resume</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            A snapshot of my academic and professional journey
          </h1>
          
          <motion.a
            href="/resume/Gulshan-Kumar-Yadav-Resume.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-[#B8F36B] text-[#07110F] font-inter font-semibold rounded-lg hover:bg-[#B8F36B]/90 transition-all duration-200 hover:scale-105"
          >
            Download Resume (PDF)
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Education</h2>
            
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-white font-poppins font-semibold text-base mb-1">
                  B.Tech in Computer Science
                </h3>
                <p className="text-[#B8F36B] font-inter text-xs font-medium mb-1">
                  Galgotias University
                </p>
                <p className="text-gray-400 font-inter text-sm">
                  2023 – 2027 | 4th Year
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-white font-poppins font-semibold text-base mb-1">
                  Class XII (PCM)
                </h3>
                <p className="text-[#B8F36B] font-inter text-xs font-medium mb-1">
                  Saraswati Vidya Mandir
                </p>
                <p className="text-gray-400 font-inter text-sm">
                  2021 – 2023 | 69%
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-white font-poppins font-semibold text-base mb-1">
                  Class X
                </h3>
                <p className="text-[#B8F36B] font-inter text-xs font-medium mb-1">
                  Saraswati Vidya Mandir
                </p>
                <p className="text-gray-400 font-inter text-sm">
                  2021 | 78%
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Key Highlights Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Key Highlights</h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#173D32] p-5 rounded-xl border border-[#173D32] shadow-sm mb-4"
            >
              <ul className="space-y-4">
                {[
                  '100+ DSA problems solved on LeetCode',
                  'Strong problem-solving skills',
                  'Full-stack project experience',
                  'Knowledge of Cloud and System Design',
                  'Interest in AI/ML',
                  'Quick learner and team player',
                ].map((highlight, index) => (
                  <li className="text-gray-300 font-inter text-sm flex items-start">
                    <span className="text-[#B8F36B] mr-3 mt-1">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#B8F36B]/10 border-l-4 border-[#B8F36B] p-4 rounded-r-xl"
            >
              <p className="text-[#B8F36B] font-poppins text-lg italic">
                "Continuous learning and consistent effort lead to excellence."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
