import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';

// ▼▼ FILL IN YOUR DETAILS HERE. Anything left empty is not shown on the page. ▼▼
const details = {
  email: 'yadavgulshankumar507@gmail.com',
  phone: '', // e.g. '+91 98765 43210'
  linkedin: 'https://www.linkedin.com/in/gulshan-yadav-0943622ba',
  github: 'https://github.com/gulshankumaryadav11',
  instagram: '', // full link, starting with https://
  location: 'India',
  formEndpoint: '', // form service link, e.g. from formspree.io
};
// ▲▲ FILL IN YOUR DETAILS HERE ▲▲

const links = [
  { label: 'Email', value: details.email, href: `mailto:${details.email}` },
  { label: 'Phone', value: details.phone, href: `tel:${details.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: details.linkedin, href: details.linkedin },
  { label: 'GitHub', value: details.github, href: details.github },
  { label: 'Instagram', value: details.instagram, href: details.instagram },
].filter((item) => item.value);

const fields = [
  { name: 'name', label: 'Your Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Your Email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Your Message', type: 'textarea', autoComplete: 'off' },
];

const emptyForm = { name: '', email: '', message: '' };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Name is required';
  if (!email.trim()) errors.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Email is invalid';
  if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
};

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | opened | failed
  const reduceMotion = useReducedMotion();
  const canSend = Boolean(details.formEndpoint || details.email);

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6 },
  };

  const handleChange = ({ target }) => {
    setForm((previous) => ({ ...previous, [target.name]: target.value }));
    setErrors((previous) => ({ ...previous, [target.name]: undefined }));
    setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Without a form service, hand the message to the visitor's own email app
    if (!details.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${details.email}?subject=${subject}&body=${body}`;
      setStatus('opened');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(details.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('Request failed');
      setForm(emptyForm);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const messages = {
    sent: 'Your message has been sent. Thank you!',
    opened: 'Your email app should open now. Press send there to deliver the message.',
    failed: 'The message could not be sent. Please try again or use one of the links.',
  };

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F5F7F5]">
      <div className="mx-auto max-w-[1140px] px-5 pb-24 pt-28 sm:px-8 lg:pt-36">
        <motion.h1 {...reveal} className="font-['Space_Grotesk'] text-5xl font-bold leading-none sm:text-7xl lg:text-8xl">
          Let&apos;s <span className="text-[#8AA9C9]">talk.</span>
        </motion.h1>
        <p className="mt-6 max-w-xl font-['Inter'] leading-7 text-[#9AA6A0]">
          Feel free to reach out for collaborations, opportunities or just a friendly hello!
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          {/* Contact links */}
          <motion.div {...reveal}>
            <ul className="border-b border-white/10">
              {links.map(({ label, value, href }) => (
                <li key={label} className="border-t border-white/10">
                  <a
                    href={href}
                    {...(href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-[#8AA9C9]"
                  >
                    <span className="min-w-0">
                      <span className="block font-['Space_Grotesk'] text-2xl font-bold transition group-hover:text-[#8AA9C9]">
                        {label}
                      </span>
                      <span className="block break-all font-['Inter'] text-sm text-[#9AA6A0]">
                        {value.replace(/^https:\/\/(www\.)?/, '')}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="shrink-0 text-[#9AA6A0] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AA9C9]" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-['Inter'] text-sm text-[#9AA6A0]">Based in {details.location}</p>
          </motion.div>

          {/* Form */}
          <motion.form {...reveal} onSubmit={handleSubmit} noValidate className="rounded-[28px] border border-white/10 bg-[#101620] p-6 sm:p-9">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold">Send a Message</h2>

            {fields.map(({ name, label, type, autoComplete }) => {
              const Field = type === 'textarea' ? 'textarea' : 'input';

              return (
                <div key={name} className="mt-6">
                  <label htmlFor={name} className="block font-['Inter'] text-sm text-[#9AA6A0]">
                    {label}
                  </label>
                  <Field
                    id={name}
                    name={name}
                    {...(type === 'textarea' ? { rows: 4 } : { type })}
                    autoComplete={autoComplete}
                    value={form[name]}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                    className={`mt-2 w-full resize-none rounded-none border-0 border-b bg-transparent px-0 py-2 font-['Inter'] text-[#F5F7F5] outline-none transition focus:border-[#8AA9C9] ${
                      errors[name] ? 'border-red-400' : 'border-white/20'
                    }`}
                  />
                  {errors[name] && (
                    <p id={`${name}-error`} className="mt-1 font-['Inter'] text-xs text-red-400">
                      {errors[name]}
                    </p>
                  )}
                </div>
              );
            })}

            <button
              type="submit"
              disabled={!canSend || status === 'sending'}
              className="mt-8 w-full cursor-pointer rounded-full bg-[#8AA9C9] py-3.5 font-['Inter'] text-sm font-semibold text-[#070C12] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8AA9C9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            <p role="status" className="mt-4 font-['Inter'] text-sm text-[#9AA6A0]">
              {canSend ? messages[status] : 'The form is not set up yet. Please use one of the links.'}
            </p>
          </motion.form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
