import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';
import { personalInfo } from '../../data/siteData';
import Magnetic from '../ui/Magnetic';
import photo from "../../assets/photo.png";

// Framer Motion variants describe an animation as a set of named states
// ("hidden" and "visible"). We reuse these across the letters/lines below
// so the whole intro animates in as one orchestrated sequence rather
// than several unrelated effects.
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }, // each child animates 0.12s after the last
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  // Tracks mouse position relative to the card center, used to create
  // a subtle 3D "tilt" effect — this is the section's signature detail.
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    // Convert mouse position into a -1 to 1 range across the card
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Ambient background blobs — soft, slow-moving color glows behind
          the content. Purely decorative, so they're aria-hidden. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[100px] animate-blob" />
        <div className="absolute top-1/3 right-10 h-72 w-72 rounded-full bg-amber/10 blur-[100px] animate-blob [animation-delay:4s]" />
      </div>

      <div className="section grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14 items-center py-0">
        {/* Left: animated intro text */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.p variants={lineVariants} className="section-eyebrow">
            {personalInfo.availability}
          </motion.p>

          <motion.h1
            variants={lineVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-semibold leading-[1.1] tracking-tight text-ink"
          >
            Hi, I'm {personalInfo.name.split(' ')[0]}
            <br />
            <span className="text-accent">{personalInfo.role}</span>
          </motion.h1>

          <motion.p
            variants={lineVariants}
            className="mt-6 max-w-md text-lg text-ink-muted"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div variants={lineVariants} className="mt-10 flex flex-wrap gap-4">
            <Magnetic strength={0.25}>
              <a href="#projects" className="btn-primary">
                View my work
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right: signature glass status card with mouse-tilt effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{
            transform: `rotateY(${tilt.x * 10}deg) rotateX(${-tilt.y * 10}deg)`,
          }}
          className="glass mx-auto w-full max-w-sm rounded-3xl p-6 transition-transform duration-200 [transform-style:preserve-3d]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Status
            </span>
            <span className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available
            </span>
          </div>

          <div className="mt-6 h-56 overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 to-amber/10">
            <img
              src={photo}
              alt="Samir Solanki"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-ink font-medium">{personalInfo.name}</p>
            <p className="text-sm text-ink-muted">{personalInfo.location}</p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 space-y-2">
            {[
              { icon: "🎓", text: "IT Student" },
              { icon: "💻", text: "Full-Stack Developer" },
              { icon: "🧩", text: "DSA Enthusiast" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium text-ink-muted">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted hover:text-accent"
      >
        <HiArrowDown size={20} />
      </motion.a>
    </section>
  );
}
