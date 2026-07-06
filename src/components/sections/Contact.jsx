import { useState } from 'react';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from 'react-icons/hi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import { personalInfo } from '../../data/siteData';

export default function Contact() {
  const formRef = useScrollReveal();
  const infoRef = useScrollReveal();

  // Simple controlled form state. This demo doesn't send the email
  // anywhere yet — hook this up to a service like Formspree, EmailJS,
  // or your own backend when you're ready to go live.
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData); // replace with real submit logic
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <SectionHeading
        index="05"
        label="Contact"
        title="Let's build something together"
        subtitle="Have a project in mind, or just want to say hi? My inbox is open."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1fr] gap-10">
        {/* Contact details */}
        <div ref={infoRef} className="reveal space-y-6">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3 text-ink hover:text-accent-soft transition-colors"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full glass">
              <HiOutlineMail size={18} />
            </span>
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-3 text-ink hover:text-accent-soft transition-colors"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full glass">
              <HiOutlinePhone size={18} />
            </span>
            {personalInfo.phone}
          </a>
          <div className="flex items-center gap-3 text-ink-muted">
            <span className="grid h-10 w-10 place-items-center rounded-full glass">
              <HiOutlineLocationMarker size={18} />
            </span>
            {personalInfo.location}
          </div>
        </div>

        {/* Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="reveal glass rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-ink-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3
                text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-ink-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3
                text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-ink-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3
                text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition-colors resize-none"
            />
          </div>

          <button type="submit" className="btn-primary w-full justify-center">
            {isSubmitted ? 'Message sent ✓' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
