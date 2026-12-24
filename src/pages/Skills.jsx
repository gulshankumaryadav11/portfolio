import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { skillsData } from '../data/skills';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';

const iconMap = { ...FaIcons, ...SiIcons };

const categories = [
  { key: 'programmingLanguages', title: 'Programming Languages', description: 'Languages I use to build software solutions.' },
  { key: 'frontend', title: 'Frontend Development', description: 'Creating responsive and interactive user interfaces.' },
  { key: 'backend', title: 'Backend Development', description: 'Building application logic and REST APIs.' },
  { key: 'databases', title: 'Databases', description: 'Working with data storage and management.' },
  { key: 'tools', title: 'Tools & Platforms', description: 'Development tools and platforms I work with.' },
  { key: 'other', title: 'Other Skills', description: 'Additional concepts and technical knowledge.' },
];

const Skills = () => {
  const [filter, setFilter] = useState('all');
  const reduceMotion = useReducedMotion();

  const available = categories.filter((category) => skillsData?.[category.key]?.length > 0);
  const visible = available.filter((category) => filter === 'all' || category.key === filter);
  const totalSkills = available.reduce((total, category) => total + skillsData[category.key].length, 0);

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.5 },
  };

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F5F7F5]">
      <section className="mx-auto grid max-w-[1140px] gap-12 px-5 pb-24 pt-28 sm:px-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16 lg:pt-36">
        {/* Side panel: stays in view on desktop */}
        <motion.aside {...reveal} className="self-start lg:sticky lg:top-32">
          <h1 className="font-['Space_Grotesk'] text-5xl font-bold leading-none sm:text-6xl">
            My
            <br />
            <span className="text-[#8AA9C9]">Skills.</span>
          </h1>
          <p className="mt-5 max-w-md font-['Inter'] text-sm leading-7 text-[#9AA6A0]">
            Technologies, programming languages and development tools I use to build modern web
            applications and complete full stack solutions.
          </p>
          <p className="mt-6 flex items-baseline gap-3 font-['Inter'] text-sm text-[#9AA6A0]">
            <span className="font-['Space_Grotesk'] text-4xl font-bold text-[#F5F7F5]">{totalSkills}</span>
            Technical Skills
          </p>

          {available.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col" role="group" aria-label="Filter skills">
              {[{ key: 'all', title: 'All' }, ...available].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={filter === item.key}
                  onClick={() => setFilter(item.key)}
                  className={`cursor-pointer border-b-2 py-2 text-left font-['Inter'] text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8AA9C9] lg:border-b-0 lg:border-l-2 lg:pl-4 ${
                    filter === item.key
                      ? 'border-[#8AA9C9] font-semibold text-[#F5F7F5]'
                      : 'border-transparent text-[#9AA6A0] hover:text-[#8AA9C9] lg:border-white/10'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}
        </motion.aside>

        {/* Category rows */}
        <div>
          {visible.length === 0 && (
            <p className="font-['Inter'] text-[#9AA6A0]">Technical skills will appear here.</p>
          )}

          <AnimatePresence mode="popLayout">
            {visible.map(({ key, title, description }, index) => (
              <motion.article
                key={key}
                layout={!reduceMotion}
                {...reveal}
                exit={{ opacity: 0 }}
                className="border-t border-white/10 py-9 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-['Space_Grotesk'] text-sm text-[#8AA9C9]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="font-['Space_Grotesk'] text-2xl font-bold">{title}</h2>
                    <p className="mt-1 font-['Inter'] text-sm text-[#9AA6A0]">{description}</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-3 sm:pl-9">
                  {skillsData[key].map((skill) => {
                    const Icon = iconMap[skill.icon] || FaIcons.FaCode;

                    return (
                      <li
                        key={skill.name}
                        className="flex items-center gap-3 rounded-full border border-white/10 bg-[#101620] py-2 pl-2 pr-5 transition hover:border-[#8AA9C9]/50"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8AA9C9]/10 text-[#8AA9C9]">
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <span className="font-['Inter'] text-sm">{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default Skills;
