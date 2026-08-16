import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { TypeWriter } from '../components/TypeWriter';
import { MagneticButton } from '../components/MagneticButton';

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const labelText = 'AI / ML • DATA SCIENCE • SOFTWARE'.split('');
  const headingWords = 'Building intelligent systems from ideas to reality.'.split(' ');

  return (
    <section id="home" className="min-h-screen relative flex items-center overflow-hidden">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)] pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        {/* Label */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.04 },
            },
          }}
          className="font-mono text-xs tracking-[0.3em] text-white/40 mb-6 flex flex-wrap"
        >
          {labelText.map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.div>

        {/* Main Heading — word-by-word reveal */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.2,
              },
            },
          }}
          className="text-4xl md:text-5xl lg:text-7xl font-light text-white leading-tight tracking-tight flex flex-wrap gap-x-3 gap-y-2"
        >
          {headingWords.map((word, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { y: 40, opacity: 0, filter: 'blur(8px)' },
                visible: {
                  y: 0,
                  opacity: 1,
                  filter: 'blur(0px)',
                  transition: { type: 'spring', damping: 20, stiffness: 100 },
                },
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Typewriter role cycling */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-4 h-6"
        >
          <TypeWriter
            words={[
              'AI/ML Enthusiast',
              'Python Developer',
              'Data Science Explorer',
              'Building Intelligent Systems',
            ]}
            className="font-mono text-sm tracking-[0.1em] text-white/30"
          />
        </motion.div>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-base md:text-lg text-white/50 max-w-2xl mt-6 leading-relaxed"
        >
          I'm Aditya Raghuvanshi, an Information Technology student exploring AI/ML, Python, Data Science and software development through practical projects.
        </motion.p>

        {/* Buttons — now magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton
            as="button"
            onClick={scrollToProjects}
            className="bg-white text-black px-8 py-3.5 font-mono text-xs tracking-[0.15em] hover:bg-white/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            data-cursor
            data-cursor-label="VIEW"
          >
            EXPLORE PROJECTS
          </MagneticButton>

          <MagneticButton
            as="a"
            href={siteConfig.resumePath}
            download
            className="border border-white/20 text-white px-8 py-3.5 font-mono text-xs tracking-[0.15em] hover:bg-white/5 hover:border-white/30 transition-all duration-300 inline-flex items-center justify-center"
            data-cursor
          >
            DOWNLOAD RESUME
          </MagneticButton>
        </motion.div>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-5"
        >
          <a
            href={siteConfig.github.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.15em] text-white/25 hover:text-white/60 transition-all duration-300 inline-flex items-center gap-2 group"
            data-cursor
          >
            VIEW GITHUB
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-16 bg-gradient-to-b from-white/0 via-white/30 to-white/0 mb-3"
        />
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/15">SCROLL</span>
      </motion.div>
    </section>
  );
}
