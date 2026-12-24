
import { Component, lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowRight, ArrowDown, ChartColumn, Code2, Database, ExternalLink, Mail } from 'lucide-react';
import { FaGithub, FaJava, FaReact } from 'react-icons/fa';
import { SiSpringboot } from 'react-icons/si';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/manrope/500.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const HeroScene = lazy(() => import('./HeroScene'));

// If WebGL or the 3D chunk fails, the page keeps working without the scene
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const theme = {
  '--bg': '#05070A',
  '--accent': '#8AA9C9',
};

const highlights = [
  { icon: FaJava, label: 'Java', color: 'text-orange-400' },
  { icon: SiSpringboot, label: 'Spring Boot', color: 'text-[#6DB33F]' },
  { icon: FaReact, label: 'React', color: 'text-sky-400' },
  { icon: Database, label: 'SQL', color: 'text-gray-300' },
];

const technologies = [
  'Java',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Spring Boot',
  'REST APIs',
  'SQL',
  'Postman',
];

const stats = [
  { number: '100+', label: 'DSA Problems' },
  { number: '6+', label: 'Projects Built' },
  { number: '2+', label: 'Certifications' },
  { number: '∞', label: 'Curiosity' },
];

const glass =
  'border border-white/10 bg-[#101620]/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)]';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]';

const Background = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {/* Ambient light */}
    <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[#2F465F]/20 blur-[130px]" />
    <div className="absolute -right-32 top-10 h-[620px] w-[620px] rounded-full bg-[#2B425C]/20 blur-[140px]" />
    <div className="absolute left-[45%] top-[320px] h-[260px] w-[260px] rounded-full bg-[#3A4F6A]/15 blur-[100px]" />

    {/* Blurred desk monitor */}
    <div className="absolute left-[1%] top-[280px] hidden h-[180px] w-[150px] rotate-1 rounded-md border-[6px] border-black/80 bg-[#111A26] p-5 opacity-70 blur-[1.5px] min-[1400px]:block">
      <p className="font-['Space_Grotesk'] text-xl font-semibold leading-7 text-[#8AA9C9]">
        Build.
        <br />
        Innovate.
        <br />
        Grow.
      </p>
      <span className="mt-3 block h-0.5 w-8 bg-[#8AA9C9]/60" />
    </div>

    {/* Curved lines */}
    <svg
      className="absolute inset-x-0 top-0 h-[760px] w-full"
      viewBox="0 0 1440 760"
      preserveAspectRatio="none"
      fill="none"
    >
      <path d="M0 620 C130 650 220 690 290 760" stroke="#8AA9C9" strokeOpacity="0.45" />
      <path d="M1440 90 C1360 260 1250 330 1150 420" stroke="#8AA9C9" strokeOpacity="0.2" />
      <path d="M760 660 C980 730 1250 650 1440 440" stroke="#8AA9C9" strokeOpacity="0.18" />
    </svg>

    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--bg)] to-transparent" />
  </div>
);

const Home = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const spotlightRef = useRef(null);
  const parallaxRef = useRef(null);
  const [wide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  const moveTo = useRef(null);

  useGSAP(
    () => {
      if (reduceMotion) return;

      // Character reveal for the name
      SplitText.create('.split', {
        type: 'words,chars',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 60,
            opacity: 0,
            duration: 0.7,
            stagger: 0.035,
            delay: 0.25,
            ease: 'power3.out',
          }),
      });

      // Count the statistics up when they scroll into view
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: end,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}+`;
          },
        });
      });

      moveTo.current = {
        x: gsap.quickTo(parallaxRef.current, 'x', { duration: 0.6 }),
        y: gsap.quickTo(parallaxRef.current, 'y', { duration: 0.6 }),
      };
    },
    { scope: rootRef, dependencies: [reduceMotion] },
  );

  // Cursor spotlight and subtle parallax (mouse only)
  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    spotlightRef.current.style.opacity = '1';
    spotlightRef.current.style.transform = `translate(${event.clientX - box.left - 250}px, ${event.clientY - box.top - 250}px)`;
    moveTo.current?.x((event.clientX / window.innerWidth - 0.5) * 16);
    moveTo.current?.y((event.clientY / window.innerHeight - 0.5) * 12);
  };

  const fadeIn = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay },
  });

  const float = (distance, duration) => ({
    animate: reduceMotion ? undefined : { y: [0, distance, 0] },
    transition: { duration, repeat: Infinity, ease: 'easeInOut' },
  });

  return (
    <main ref={rootRef} style={theme} onPointerMove={handlePointerMove} className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-white">
      <Background />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(138,169,201,0.04),transparent_65%)] opacity-0"
      />

      <section className="relative z-10 mx-auto max-w-[1140px] px-5 pb-10 pt-28 sm:px-8 lg:pt-32">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          {/* LEFT */}
          <motion.div {...fadeIn(0.1)}>
            <div className="mb-6 inline-flex flex-wrap items-center rounded-full border border-white/10 bg-white/[0.03] text-[11px] backdrop-blur-sm sm:text-xs">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8AA9C9]/25 bg-[#8AA9C9]/10 px-3 py-1.5 font-['Inter'] font-medium sm:px-4 text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Available for Work
              </span>
              <span className="px-3 py-1.5 font-['Inter'] text-gray-300 sm:px-4">B.Tech CSE · 2027 Batch</span>
            </div>

            <p className="font-['Space_Grotesk'] text-xl text-gray-400 sm:text-2xl">Hello, I&apos;m</p>

            <h1 className="mt-1 font-['Space_Grotesk'] text-[2.2rem] font-bold leading-[1.05] tracking-tight min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[3.3rem] xl:text-[4.1rem]">
              <span className="split block">Gulshan Kumar</span>
              <span className="block text-[var(--accent)]">
                <span className="split inline-block">Yadav.</span>
                <span
                  aria-hidden="true"
                  className="ml-3 inline-block h-[0.9em] w-0.5 translate-y-[0.12em] bg-[#8AA9C9]/60 motion-safe:animate-pulse"
                />
              </span>
            </h1>

            <h2 className="mt-3 font-['Space_Grotesk'] text-2xl font-medium sm:text-[1.7rem]">
              Full Stack Developer
            </h2>

            <ul className="mt-4 flex flex-wrap items-center gap-y-2 font-['Inter'] text-sm text-gray-200 sm:text-base font-['Manrope']">
              {highlights.map(({ icon: Icon, label, color }) => (
                <li
                  key={label}
                  className="mr-2.5 flex items-center gap-1.5 border-r border-white/15 pr-2.5 sm:mr-4 sm:gap-2 sm:pr-4 last:mr-0 last:border-0 last:pr-0"
                >
                  <Icon aria-hidden="true" className={`text-lg ${color}`} />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-5 max-w-[470px] font-['Inter'] text-sm leading-6 text-gray-400 sm:text-[15px]">
              I build practical web applications and AI-powered solutions using modern frontend and
              backend technologies. I enjoy solving real-world problems, developing scalable
              applications and turning ideas into useful software products.
            </p>

            <ul className="mt-6 flex max-w-[480px] flex-wrap gap-2.5">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-1.5 font-['Inter'] text-xs text-gray-200 transition-colors hover:border-[#8AA9C9]/40 hover:text-[var(--accent)]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className={`group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-6 py-3 font-['Inter'] text-sm font-semibold text-[#070C12] transition hover:-translate-y-0.5 hover:brightness-110 ${focusRing}`}
              >
                Explore My Projects
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className={`inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 font-['Inter'] text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#8AA9C9]/60 hover:text-[var(--accent)] ${focusRing}`}
              >
                <Mail size={16} />
                Get In Touch
              </Link>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div {...fadeIn(0.3)} className="relative mx-auto w-full max-w-[420px]">
            {wide && !reduceMotion && (
              <div className="pointer-events-none absolute -inset-28">
                <SceneBoundary>
                  <Suspense fallback={null}>
                    <HeroScene />
                  </Suspense>
                </SceneBoundary>
              </div>
            )}
            <div ref={parallaxRef} className="relative">

            <div className="relative overflow-hidden rounded-[28px] border border-[#8AA9C9]/30 bg-[#101620]/80 shadow-[0_25px_80px_rgba(0,0,0,0.5)]">
              <div className="h-[390px] bg-gradient-to-br from-[#1B2D42] via-[#111D2B] to-[#070C12] sm:h-[433px]">
                {imageFailed ? (
                  <div className="flex h-full items-center justify-center font-['Space_Grotesk'] text-6xl font-bold text-[var(--accent)]">
                    GY
                  </div>
                ) : (
                  <img
                    src="/images/profile.jpg"
                    alt="Gulshan Kumar Yadav"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                    onError={() => setImageFailed(true)}
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-4 px-8 py-4">
                <div className="border-l-[3px] border-[var(--accent)] pl-3">
                  <p className="font-['Inter'] text-[10px] uppercase tracking-wider text-gray-400">
                    Primary Focus
                  </p>
                  <p className="mt-0.5 font-['Inter'] text-sm font-semibold">Full Stack Development</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8AA9C9]/20 bg-[#8AA9C9]/10 text-[var(--accent)]">
                  <ChartColumn aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Tech Stack card */}
            <motion.div
              {...float(7, 4)}
              className={`absolute -right-2 top-8 flex items-center gap-3 rounded-2xl px-3.5 py-3 sm:-right-6 lg:-right-2 xl:-right-12 ${glass}`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8AA9C9]/10 text-[var(--accent)]">
                <Code2 aria-hidden="true" />
              </span>
              <div className="font-['Inter']">
                <p className="text-[10px] uppercase tracking-wider text-gray-400">Tech Stack</p>
                <p className="mt-1 text-[11px] font-semibold">Java • Spring Boot • React</p>
              </div>
            </motion.div>

            {/* Featured Project card */}
            <motion.div
              {...float(-7, 3.5)}
              className={`absolute -left-2 bottom-[86px] w-[210px] rounded-2xl p-4 sm:-left-14 sm:w-[230px] sm:p-5 ${glass}`}
            >
              <p className="flex items-center gap-2 font-['Inter'] text-[10px] uppercase tracking-wider text-gray-400">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Featured Project
              </p>
              <h3 className="mt-2 font-['Space_Grotesk'] text-lg font-bold">EMIPI</h3>
              <p className="font-['Inter'] text-xs text-gray-400">AI Email Reply Generator</p>
              <Link
                to="/projects"
                className={`mt-3 inline-flex items-center gap-3 font-['Inter'] text-sm font-semibold text-[var(--accent)] ${focusRing}`}
              >
                Explore Project
                <ExternalLink size={14} />
              </Link>
            </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll button */}
        <div className="mt-8 flex justify-center">
          <a
            href="#highlights"
            aria-label="Scroll down"
            onClick={(event) => {
              event.preventDefault();
              document
                .getElementById('highlights')
                ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
            }}
            className={`flex h-9 w-6 items-center justify-center rounded-full border border-white/25 text-[10px] text-gray-400 hover:text-[var(--accent)] ${focusRing}`}
          >
            <ArrowDown size={12} />
          </a>
        </div>

        {/* Statistics */}
        <div id="highlights" className="mt-20 scroll-mt-28 border-t border-white/10 pt-10">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition hover:-translate-y-1 hover:border-[#8AA9C9]/30 sm:p-6"
              >
                <p className="font-['Space_Grotesk'] text-3xl font-bold text-[var(--accent)]"><span data-count={stat.number.endsWith('+') ? parseInt(stat.number, 10) : undefined}>{stat.number}</span></p>
                <p className="mt-2 font-['Inter'] text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <a
            href="https://github.com/gulshankumaryadav11"
            target="_blank"
            rel="noopener noreferrer"
            className={`mx-auto mt-8 flex w-fit items-center gap-2 font-['Inter'] text-sm text-gray-400 hover:text-[var(--accent)] ${focusRing}`}
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </section>
    </main>
  );
};

export default Home;
