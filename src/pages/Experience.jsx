import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';

// Certificate ki detail yahan bharo. Jiska title khali hai, wo page par nahi dikhega.
const certificates = [
  { title: '', issuer: '', date: '', link: '' },
  { title: '', issuer: '', date: '', link: '' },
];

const Experience = () => {
  const filled = certificates.filter((item) => item.title);

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F5F7F5]">
      <div className="mx-auto max-w-[1140px] px-5 pb-24 pt-28 sm:px-8 lg:pt-36">
        <h1 className="font-['Space_Grotesk'] text-4xl font-bold sm:text-6xl">
          Experience &amp; <span className="text-[#8AA9C9]">Certificates.</span>
        </h1>

        <section className="mt-12 rounded-[28px] border border-white/10 bg-[#101620] p-7 sm:p-9">
          <p className="font-['Inter'] text-sm text-[#8AA9C9]">Experience</p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold">Fresher</h2>
          <p className="mt-3 max-w-xl font-['Inter'] leading-7 text-[#9AA6A0]">
            B.Tech CSE student (2027 batch), open to software development opportunities.
          </p>
        </section>

        <h2 className="mt-16 font-['Space_Grotesk'] text-3xl font-bold">Certificates</h2>

        {filled.length === 0 ? (
          <p className="mt-4 font-['Inter'] text-[#9AA6A0]">Certificates will be added soon.</p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {filled.map((item) => (
              <li key={item.title} className="rounded-[28px] border border-white/10 bg-[#101620] p-7">
                <h3 className="font-['Space_Grotesk'] text-xl font-bold">{item.title}</h3>
                <p className="mt-2 font-['Inter'] text-sm text-[#9AA6A0]">
                  {[item.issuer, item.date].filter(Boolean).join(' · ')}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-['Inter'] text-sm font-semibold text-[#8AA9C9] underline"
                  >
                    View Certificate
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
};

export default Experience;
