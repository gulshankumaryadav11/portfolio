import { motion } from 'framer-motion';

const About = () => {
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
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">About Me</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl">
            Who Am I?
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#B8F36B]/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#B8F36B]/10 rounded-full blur-xl"></div>
              
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-4 border-[#B8F36B]/30 bg-gradient-to-br from-[#B8F36B]/20 to-gray-100">
                <img
                  src="/images/profile.jpg"
                  alt="Gulshan Kumar Yadav - B.Tech CSE Student"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Crect fill="%2317332B" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23B8F36B"%3EProfile Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-[#173D32] px-4 py-2 rounded-xl border border-[#B8F36B]/30 shadow-sm">
                <p className="text-[#B8F36B] font-inter text-xs font-semibold text-center">
                  4th Year
                  <br />
                  B.Tech CSE
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-gray-700 font-inter text-base leading-relaxed">
              I'm Gulshan Kumar Yadav, a 4th year B.Tech CSE student at Galgotias University. I'm passionate about software development, problem solving and building meaningful projects that create real-world impact. I love learning new technologies and continuously improving my skills.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-[#B8F36B] font-poppins font-semibold text-base mb-1">Education</h3>
                <p className="text-white font-inter text-sm font-medium">B.Tech CSE</p>
                <p className="text-gray-300 font-inter text-xs">Galgotias University</p>
                <p className="text-gray-300 font-inter text-xs">2023 – 2027</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-[#B8F36B] font-poppins font-semibold text-base mb-1">Location</h3>
                <p className="text-white font-inter text-sm font-medium">India</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-[#B8F36B] font-poppins font-semibold text-base mb-1">Interests</h3>
                <p className="text-white font-inter text-sm font-medium">Web Development</p>
                <p className="text-gray-300 font-inter text-xs">DSA | Cloud | AI</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-[#173D32] p-4 rounded-xl border border-[#173D32] shadow-sm"
              >
                <h3 className="text-[#B8F36B] font-poppins font-semibold text-base mb-1">Goal</h3>
                <p className="text-white font-inter text-sm font-medium">To become a skilled</p>
                <p className="text-gray-300 font-inter text-xs">Software Engineer</p>
              </motion.div>
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-[#B8F36B]/10 border-l-4 border-[#B8F36B] p-4 rounded-r-xl"
            >
              <p className="text-[#B8F36B] font-poppins text-lg italic">
                "Always curious to learn and build something better."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
