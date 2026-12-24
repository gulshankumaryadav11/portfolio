import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8AA9C9]';
const round = `flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-400 transition hover:border-[#8AA9C9]/50 hover:text-[#8AA9C9] ${focusRing}`;

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#05070A]">
    <div className="mx-auto max-w-[1140px] px-5 py-8 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
        <Link to="/" className={`text-center lg:text-left ${focusRing}`}>
          <span className="block font-semibold text-white">Gulshan Kumar Yadav</span>
          <span className="block text-xs text-[#8AA9C9]">Full Stack Developer</span>
        </Link>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className={`text-sm text-gray-400 transition hover:text-[#8AA9C9] ${focusRing}`}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-3">
          <a
            href="https://github.com/gulshankumaryadav11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={round}
          >
            <FaGithub size={16} />
          </a>
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`cursor-pointer ${round}`}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <p className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Gulshan Kumar Yadav. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
