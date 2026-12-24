import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';

const liveUrl = 'https://email-writer-fh.vercel.app/';

const repositories = [
  { name: 'Frontend', url: 'https://github.com/gulshankumaryadav11/email-writer-fh' },
  { name: 'Backend', url: 'https://github.com/gulshankumaryadav11/email-writer-sb' },
  { name: 'Gmail Extension', url: 'https://github.com/gulshankumaryadav11/gmail-ai-reply-extension' },
];

const technologies = ['React.js', 'Java', 'Spring Boot', 'Spring AI', 'Groq API', 'Llama 3.1', 'PostgreSQL', 'JWT'];

const features = [
  'AI-powered email reply generation',
  '7 different writing tones',
  'Gmail browser extension integration',
  'Spring Boot REST API backend',
  'Secure authentication with JWT',
];

const tile = 'rounded-[28px] border border-white/10 bg-[#101620] p-7 sm:p-9';
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8AA9C9]';
const external = { target: '_blank', rel: 'noopener noreferrer' };

const Projects = () => {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.6 },
  };

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F5F7F5]">
      <div className="mx-auto max-w-[1140px] px-5 pb-24 pt-28 sm:px-8 lg:pt-36">
        <motion.h1 {...reveal} className="font-['Space_Grotesk'] text-4xl font-bold sm:text-6xl">
          Featured <span className="text-[#8AA9C9]">Project.</span>
        </motion.h1>
        <p className="mt-5 max-w-2xl font-['Inter'] leading-7 text-[#9AA6A0]">
          A look at a project I have designed and developed, combining full stack development with
          AI-powered functionality to solve a real-world problem.
        </p>

        {/* Main banner */}
        <motion.article {...reveal} className="mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-[#111D2B]">
          <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <h2 className="font-['Space_Grotesk'] text-6xl font-bold tracking-tight sm:text-8xl">
                EMIPI<span className="text-[#8AA9C9]">.</span>
              </h2>
              <p className="mt-2 font-['Inter'] text-[#8AA9C9]">AI Email Reply Generator</p>
              <p className="mt-6 max-w-lg font-['Inter'] leading-8 text-[#9AA6A0]">
                EMIPI is an AI-powered email reply generator designed to make email communication
                faster and easier. It generates contextual email responses using AI and allows users
                to select from different writing tones.
              </p>
              <a
                href={liveUrl}
                {...external}
                className={`mt-8 inline-flex items-center gap-2 rounded-full bg-[#8AA9C9] px-7 py-3.5 font-['Inter'] text-sm font-semibold text-[#070C12] transition hover:brightness-110 ${focusRing}`}
              >
                Live Preview <ArrowUpRight size={17} />
              </a>
            </div>

            {/* Illustration of the app */}
            <div aria-hidden="true" className="rounded-3xl border border-white/10 bg-[#05070A] p-6 font-['Inter']">
              <p className="text-xs text-[#9AA6A0]">Original Email</p>
              <p className="mt-2 rounded-2xl rounded-tl-sm bg-[#101620] p-4 text-sm leading-6">
                Hi, I wanted to follow up on our recent discussion. Could you please share the latest
                project update?
              </p>
              <p className="mt-5 text-xs text-[#9AA6A0]">Writing Tone</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Professional', 'Friendly', 'Formal', 'Casual', 'Polite', 'Confident'].map((tone, index) => (
                  <span
                    key={tone}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      index === 0 ? 'border-[#8AA9C9] bg-[#8AA9C9] text-[#070C12]' : 'border-white/10 text-[#9AA6A0]'
                    }`}
                  >
                    {tone}
                  </span>
                ))}
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#9AA6A0]">
                Powered by Groq API · Llama 3.1
              </p>
            </div>
          </div>
        </motion.article>

        {/* Details */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <motion.section {...reveal} className={tile}>
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold">Key Features</h3>
            <ul className="mt-4 font-['Inter'] text-sm">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 border-b border-white/10 py-3.5 last:border-b-0">
                  <Check size={17} aria-hidden="true" className="shrink-0 text-[#8AA9C9]" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section {...reveal} className={tile}>
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold">Technologies Used</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5 font-['Inter'] text-sm">
              {technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-white/10 bg-[#05070A] px-4 py-2">
                  {tech}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Source code */}
        <motion.section {...reveal} className="mt-16">
          <h3 className="font-['Space_Grotesk'] text-2xl font-bold">Explore Source Code</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {repositories.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.url}
                  {...external}
                  className={`group flex items-center justify-between gap-3 rounded-2xl border border-white/10 p-5 transition hover:border-[#8AA9C9]/60 hover:bg-[#101620] ${focusRing}`}
                >
                  <span className="flex items-center gap-3 font-['Inter'] text-sm font-semibold">
                    <FaGithub size={20} aria-hidden="true" className="text-[#8AA9C9]" />
                    {repo.name}
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="text-[#9AA6A0] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </main>
  );
};

export default Projects;
