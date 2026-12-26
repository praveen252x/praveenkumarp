import { FileText, Download } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import config from "../config.js";

export default function Resume() {
  return (
    <section id="resume" className="py-28 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="My Resume" />

        <Reveal className="glass-panel rounded-3xl p-10 lg:p-12 flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-md">
            <h3 className="font-display font-semibold text-xl text-white">
              A closer look at my journey
            </h3>
            <p className="text-white/55 mt-3 leading-relaxed">
              View my resume to learn more about my education, skills, projects and experience.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={config.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-ember-gradient text-ink-950 shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <FileText size={16} /> View Resume
            </a>
            <a
              href={config.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold glass-panel hover:border-white/20 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
