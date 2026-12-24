import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import SmoothScroll from './SmoothScroll';
import RoboDog from './RoboDog';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
];

const resumePath = '/resume/Gulshan-Kumar-Yadav-Resume.pdf';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8AA9C9]';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu after navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
    <SmoothScroll />
    <RoboDog />
    <motion.header
      initial={reduceMotion ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 lg:pt-6"
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto max-w-[1110px] rounded-[28px] border backdrop-blur-xl transition-colors duration-300 ${
          scrolled || isOpen
            ? 'border-[#8AA9C9]/20 bg-[#0A0E14]/90 shadow-[0_10px_35px_rgba(0,0,0,0.45)]'
            : 'border-white/10 bg-[#101620]/55'
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 pl-5 pr-3 lg:pl-8">
          {/* Brand */}
          <Link to="/" className={`flex min-w-0 shrink-0 items-center rounded-lg ${focusRing}`}>
            <span className="font-poppins text-2xl font-bold leading-none tracking-tight">
              <span className="text-[#8AA9C9]">G</span>
              <span className="text-[#D6E0EA]">Y</span>
            </span>
            <span aria-hidden="true" className="mx-3 h-7 w-px bg-white/15 xl:mx-6" />
            <span className="flex flex-col">
              <span className="whitespace-nowrap font-poppins text-[13px] font-semibold leading-tight text-white sm:text-sm">
                Gulshan Kumar Yadav
              </span>
              <span className="mt-0.5 font-inter text-[10px] text-gray-400 sm:text-[11px]">
                Full Stack Developer
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center lg:flex xl:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);

              return (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    aria-current={active ? 'page' : undefined}
                    className={`relative block rounded-xl px-2.5 py-2 font-inter text-xs font-medium transition-colors xl:px-3.5 ${focusRing} ${
                      active
                        ? 'bg-[#8AA9C9]/[0.07] text-[#C3D3E3]'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        layoutId="navbar-active"
                        className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-[#8AA9C9] xl:inset-x-3.5"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CV button */}
          <a
            href={resumePath}
            download
            className={`hidden shrink-0 items-center gap-2.5 rounded-full border border-[#8AA9C9]/60 bg-[#8AA9C9]/[0.06] px-4 py-2 font-inter text-xs font-semibold text-white transition hover:bg-[#8AA9C9] hover:text-[#070C12] lg:inline-flex ${focusRing}`}
          >
            <Download size={15} aria-hidden="true" />
            Download CV
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white hover:border-[#8AA9C9]/40 hover:text-[#8AA9C9] lg:hidden ${focusRing}`}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="max-h-[calc(100dvh-96px)] overflow-y-auto border-t border-white/10 p-4">
                <ul className="grid grid-cols-2 gap-2">
                  {navLinks.map((link) => {
                    const active = isActive(link.path);

                    return (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          onClick={() => setIsOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={`block rounded-xl border px-4 py-3 font-inter text-sm font-medium ${focusRing} ${
                            active
                              ? 'border-[#8AA9C9]/20 bg-[#8AA9C9]/10 text-[#8AA9C9]'
                              : 'border-transparent text-gray-300 hover:bg-white/5'
                          }`}
                        >
                          {link.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={resumePath}
                  download
                  className={`mt-4 flex items-center justify-center gap-2 rounded-full bg-[#8AA9C9] py-3 font-inter text-sm font-semibold text-[#070C12] ${focusRing}`}
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
    </>
  );
};

export default Navbar;
