import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Target } from 'lucide-react';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';

const facts = [
  { icon: GraduationCap, title: 'Education', value: 'B.Tech CSE', detail: 'Galgotias University, 2023 – 2027' },
  { icon: MapPin, title: 'Location', value: 'India', detail: 'Available for opportunities' },
  { icon: Briefcase, title: 'Interests', value: 'Full Stack Development', detail: 'Software Development, Problem Solving' },
  { icon: Target, title: 'Career Goal', value: 'Software Engineer', detail: 'Building useful applications, Continuous Learning' },
];

const technologies = ['Java', 'JavaScript', 'TypeScript', 'React.js', 'Spring Boot', 'REST APIs', 'SQL', 'Postman'];

const tile = 'rounded-[28px] border border-white/10 bg-[#101620] p-7 transition-colors hover:border-[#8AA9C9]/40';

const About = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.6 },
  };

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F5F7F5]">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-4 px-5 pb-24 pt-28 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:pt-32">
        {/* Heading tile */}
        <motion.header {...reveal} className={`${tile} flex flex-col justify-between gap-10 sm:col-span-2 lg:col-span-3`}>
          <p className="font-['Inter'] text-sm text-[#8AA9C9]">About Me</p>
          <div>
            <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Building Digital Solutions <span className="text-[#8AA9C9]">With Code.</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['Inter'] leading-8 text-[#9AA6A0]">
              I&apos;m Gulshan Kumar Yadav, a B.Tech Computer Science and Engineering student at
              Galgotias University, graduating in 2027. I am focused on full stack development and
              enjoy building web applications that solve practical problems.
            </p>
          </div>
        </motion.header>

        {/* Photo tile */}
        <motion.figure {...reveal} className="relative min-h-[380px] overflow-hidden rounded-[28px] border border-white/10 bg-[#111D2B] sm:col-span-2 lg:col-span-1 lg:row-span-2">
          {imageFailed ? (
            <div className="absolute inset-0 flex items-center justify-center font-['Space_Grotesk'] text-6xl font-bold text-[#8AA9C9]">
              GY
            </div>
          ) : (
            <img
              src="/images/profile.jpg"
              alt="Gulshan Kumar Yadav"
              className="absolute inset-0 h-full w-full object-cover object-top"
              onError={() => setImageFailed(true)}
            />
          )}
          <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#05070A]/90 p-4 font-['Inter']">
            <span className="block text-sm font-semibold">Final Year Student</span>
            <span className="block text-xs text-[#8AA9C9]">Learning &amp; Building</span>
          </figcaption>
        </motion.figure>

        {/* Story tile */}
        <motion.div {...reveal} className={`${tile} space-y-4 font-['Inter'] leading-8 text-[#9AA6A0] sm:col-span-2`}>
          <p>
            I work with Java, Spring Boot, React and SQL to develop frontend and backend solutions.
            I have also explored AI-powered application development through projects like EMIPI, an
            AI email reply generator.
          </p>
          <p>
            I enjoy learning new technologies, improving my problem-solving skills and continuously
            developing my software engineering knowledge.
          </p>
        </motion.div>

        {/* Quote tile */}
        <motion.blockquote {...reveal} className="flex flex-col justify-between gap-6 rounded-[28px] bg-[#8AA9C9] p-7 text-[#070C12] sm:col-span-2 lg:col-span-1">
          <p className="font-['Space_Grotesk'] text-xl font-bold leading-snug">
            &quot;Always curious to learn, build and improve. Every project is a new opportunity to
            grow.&quot;
          </p>
          <footer className="font-['Inter'] text-sm">— Gulshan Kumar Yadav</footer>
        </motion.blockquote>

        {/* Fact tiles */}
        {facts.map(({ icon: Icon, title, value, detail }) => (
          <motion.div key={title} {...reveal} className={tile}>
            <Icon size={24} aria-hidden="true" className="text-[#8AA9C9]" />
            <h2 className="mt-8 font-['Inter'] text-sm text-[#9AA6A0]">{title}</h2>
            <p className="mt-1 font-['Space_Grotesk'] text-xl font-bold">{value}</p>
            <p className="mt-2 font-['Inter'] text-sm leading-6 text-[#9AA6A0]">{detail}</p>
          </motion.div>
        ))}

        {/* Technology tile */}
        <motion.section {...reveal} className={`${tile} sm:col-span-2 lg:col-span-4`}>
          <h2 className="font-['Space_Grotesk'] text-2xl font-bold">Technologies I Use</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <li key={tech} className="rounded-full border border-white/10 bg-[#05070A] px-5 py-2.5 font-['Inter'] text-sm">
                {tech}
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </main>
  );
};

export default About;

