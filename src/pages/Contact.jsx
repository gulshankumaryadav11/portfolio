import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: 'diksha@example.com', href: 'mailto:diksha@example.com' },
    { icon: FaPhone, label: 'Phone', value: '+91 XXXXX XXXXX', href: 'tel:+91XXXXXXXXXX' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'India', href: '#' },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/diksha', href: '#' },
    { icon: FaGithub, label: 'GitHub', value: 'github.com/diksha', href: '#' },
    { icon: FaInstagram, label: 'Instagram', value: '@diksha', href: '#' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for the field being changed
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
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
          <p className="text-[#111111] font-inter text-3xl font-bold mb-2">Get In Touch</p>
          <h1 className="font-poppins font-bold text-[#07110F] text-2xl md:text-3xl lg:text-4xl mb-4">
            Let's Build Something Amazing
          </h1>
          <p className="text-gray-600 font-inter text-base max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities or just a friendly hello!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Contact Information</h2>
            
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-3 bg-[#173D32] p-5 rounded-xl border border-[#173D32] shadow-sm hover:border-[#B8F36B] transition-all duration-200"
                >
                  <div className="w-10 h-10 bg-[#B8F36B]/10 rounded-lg flex items-center justify-center text-[#B8F36B]">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-gray-500 font-inter text-xs">{info.label}</p>
                    <p className="text-white font-inter text-sm font-medium">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#B8F36B] font-poppins font-semibold text-lg mb-4">Send a Message</h2>
            
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg"
              >
                <p className="text-green-400 font-inter text-sm">
                  Message sent successfully! I'll get back to you soon.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-inter text-xs font-medium mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-[#07110F] border rounded-lg font-inter text-white placeholder-gray-500 focus:outline-none focus:border-[#B8F36B] transition-colors duration-200 ${
                    errors.name ? 'border-red-500' : 'border-[#173D32]'
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-red-400 font-inter text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 font-inter text-xs font-medium mb-1">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-[#07110F] border rounded-lg font-inter text-white placeholder-gray-500 focus:outline-none focus:border-[#B8F36B] transition-colors duration-200 ${
                    errors.email ? 'border-red-500' : 'border-[#173D32]'
                  }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-400 font-inter text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 font-inter text-xs font-medium mb-1">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-3 py-2 bg-[#07110F] border rounded-lg font-inter text-[#111111] placeholder-gray-500 focus:outline-none focus:border-[#B8F36B] transition-colors duration-200 resize-none ${
                    errors.message ? 'border-red-500' : 'border-[#173D32]'
                  }`}
                  placeholder="Tell me about your project or opportunity..."
                />
                {errors.message && (
                  <p className="text-red-400 font-inter text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-[#B8F36B] text-[#07110F] font-inter font-semibold rounded-lg hover:bg-[#B8F36B]/90 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
