import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import config from "../config.js";
import profileImg from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-28 lg:pt-48 lg:pb-32 overflow-hidden"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-20 right-[-10%] w-[560px] h-[560px] rounded-full bg-ember-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 left-[-15%] w-[420px] h-[420px] rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        {/* ---------- LEFT: copy ---------- */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-bold text-[2.6rem] sm:text-6xl lg:text-[4.2rem] leading-[1.04] tracking-tight text-white"
          >
            Praveen <span className="text-gradient-ember">Kumar P</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 font-display text-xl sm:text-2xl text-white/70"
          >
            {config.role}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-white/60 leading-relaxed"
          >
            Computer Science Engineering student passionate about software
            development, artificial intelligence, web development, data science,
            and solving real-world problems through technology.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 font-display font-semibold tracking-[0.08em] text-sm text-violet-400"
          >
            BUILD. CREATE. INNOVATE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-ember-gradient text-ink-950 shadow-glow hover:shadow-[0_0_70px_-12px_rgba(255,106,31,0.7)] hover:-translate-y-0.5 transition-all"
            >
              View My Work
            </a>
            <a
              href={config.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold glass-panel hover:border-white/20 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold glass-panel hover:border-white/20 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex gap-3"
          >
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-ember-500/50 hover:bg-ember-600/10 hover:-translate-y-0.5 transition-all"
            >
              <Github size={18} />
            </a>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-ember-500/50 hover:bg-ember-600/10 hover:-translate-y-0.5 transition-all"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${config.social.email}`}
              aria-label="Email"
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-ember-500/50 hover:bg-ember-600/10 hover:-translate-y-0.5 transition-all"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* ---------- RIGHT: photo + floating cards ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto max-w-sm w-full"
        >
          <div className="absolute -inset-8 rounded-[2rem] bg-ember-600/25 blur-3xl -z-10" />

          <div className="relative rounded-[1.75rem] p-[1.5px] bg-gradient-to-br from-ember-500/70 via-white/10 to-violet-500/50">
            <div className="rounded-[1.7rem] overflow-hidden glass-panel aspect-[700/804]">
              <img
                src={profileImg}
                alt="Praveen Kumar P"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <motion.div
            className="absolute -left-8 bottom-8 glass-panel rounded-2xl px-5 py-4 shadow-2xl animate-float-slow"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="font-display font-semibold text-white text-sm">
              PraveenKumar P
            </div>
            <div className="text-xs text-white/50 mt-0.5">CSE Student</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
