import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#07110F]/95 backdrop-blur-md shadow-lg' : 'bg-[#07110F]'
      } border-b border-[#173D32]/20`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-[#B8F36B] rounded-lg flex items-center justify-center font-poppins font-bold text-[#07110F] text-sm group-hover:scale-110 transition-transform">
              GA
            </div>
            <span className="font-poppins font-semibold text-white text-xs hidden sm:block">
              Gulshan Kumar Yadav
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg font-inter text-xs font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-[#B8F36B] bg-[#B8F36B]/10'
                    : 'text-gray-300 hover:text-[#B8F36B] hover:bg-[#B8F36B]/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Resume Button */}
          <div className="hidden md:block">
            <a
              href="/resume/Gulshan-Kumar-Yadav-Resume.pdf"
              download
              className="px-4 py-1.5 bg-[#B8F36B] text-[#111111] font-inter font-semibold rounded-lg hover:bg-[#B8F36B]/90 transition-all duration-200 hover:scale-105"
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#07110F] border-t border-[#173D32]/20"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-4 py-2 rounded-lg font-inter text-sm font-medium transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'text-[#B8F36B] bg-[#B8F36B]/10'
                      : 'text-gray-300 hover:text-[#B8F36B] hover:bg-[#B8F36B]/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="/resume/Gulshan-Kumar-Yadav-Resume.pdf"
                download
                className="block px-4 py-2 bg-[#B8F36B] text-[#111111] font-inter font-semibold rounded-lg text-center hover:bg-[#B8F36B]/90 transition-all duration-200 mt-4"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
