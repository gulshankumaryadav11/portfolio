import { motion } from 'framer-motion';
import { blogsData } from '../data/blogs';

const Blog = () => {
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
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">My Blog</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            Thoughts, learnings and tech articles
          </h1>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogsData.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#173D32] rounded-xl border border-[#173D32] shadow-sm overflow-hidden group"
            >
              {/* Blog Image */}
              <div className="relative h-32 bg-gradient-to-br from-[#B8F36B] to-[#173D32] overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect fill="%23#173D32B" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23#B8F36B"%3EBlog Image%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#B8F36B] text-[#07110F] font-inter text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6">
                <h3 className="text-white font-poppins font-semibold text-base mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-300 font-inter text-xs mb-3 leading-relaxed">
                  {blog.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-gray-500 font-inter text-xs">
                    {blog.date}
                  </p>
                  <button className="text-[#B8F36B] font-inter text-xs font-medium hover:text-[#B8F36B]/80 transition-colors duration-200 flex items-center gap-1">
                    Read More →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
