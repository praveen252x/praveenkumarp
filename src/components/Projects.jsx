import { useEffect, useState } from "react";
import { Github, ExternalLink, Plus } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import config from "../config.js";

function TypewriterText({ text, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <dd className={`${className} text-white/65 mt-0.5`}>
      {displayed}
      <span className="inline-block w-[2px] h-[1em] bg-ember-400 align-middle ml-1 animate-blink" />
    </dd>
  );
}

function ProjectLinks({ github, demo }) {
  return (
    <div className="flex gap-3 mt-6">
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full glass-panel hover:border-ember-500/40 hover:bg-white/[0.08] transition-all"
      >
        <Github size={15} /> GitHub
      </a>
      <a
        href={demo || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!demo}
        className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full glass-panel transition-all ${
          demo
            ? "hover:border-ember-500/40 hover:bg-white/[0.08]"
            : "opacity-50 pointer-events-none"
        }`}
      >
        <ExternalLink size={15} /> Live Demo
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Projects" />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* ---- Project 01: Codex ---- */}
          <Reveal className="glass-panel rounded-3xl p-8 hover:border-ember-500/40 transition-colors flex flex-col">
            <span className="text-xs font-semibold text-ember-400 uppercase tracking-wide">
              Academic / Software Project
            </span>
            <h3 className="font-display font-bold text-2xl text-white mt-3">
              Codex
            </h3>

            <dl className="mt-5 space-y-3 text-sm">
              {[
                [
                  "Solution",
                  "Codex is a simple project that helps users learn and practice programming.",
                ],
                [
                  "Features",
                  "Coding practice, learn programming concepts, solve coding problems, simple user interface, beginner-friendly.",
                ],
                [
                  "Technologies",
                  "HTML, CSS, JavaScript, Python, Git & GitHub.",
                ],
                [
                  "My Contribution",
                  "Designed the website, developed the main features, fixed errors, tested the project, managed the project using GitHub.",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-white/40 font-medium">{label}</dt>
                  <dd className="text-white/65 mt-0.5">{value}</dd>
                </div>
              ))}

              <div>
                <TypewriterText text="Where code meets creativity and AI." />
              </div>
            </dl>

            <ProjectLinks
              github={config.projects.codex.github}
              demo={config.projects.codex.demo}
            />
          </Reveal>

          {/* ---- Project 02: E-Waste Vision AI ---- */}
          <Reveal
            delay={0.08}
            className="glass-panel rounded-3xl p-8 hover:border-ember-500/40 transition-colors flex flex-col"
          >
            <span className="text-xs font-semibold text-ember-400 uppercase tracking-wide">
              AI / Computer Vision
            </span>
            <h3 className="font-display font-bold text-2xl text-white mt-3">
              E-Waste Vision AI
            </h3>
            <p className="text-white/65 text-sm leading-relaxed mt-4">
              An AI system that uses a camera to identify useful and dangerous
              parts in electronic waste.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {["React", "FastAPI", "YOLO", "PyTorch", "OpenCV", "SQLite"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-white/60"
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>

            <ul className="flex flex-wrap gap-2 mt-4">
              {[
                "Component Identification",
                "Hazard Detection",
                "Classification",
                "Confidence Results",
                "Recovery-Value Guidance",
                "Worker Assistance",
              ].map((feature) => (
                <li
                  key={feature}
                  className="text-xs px-3 py-1.5 rounded-lg bg-ember-600/10 text-ember-400 list-none"
                >
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <ProjectLinks
                github={config.projects.ewasteVisionAI.github}
                demo={config.projects.ewasteVisionAI.demo}
              />
            </div>
          </Reveal>

          {/* ---- Coming soon slots ---- */}
          {[0, 1].map((i) => (
            <Reveal
              key={i}
              delay={0.14 + i * 0.06}
              className="glass-panel rounded-3xl p-8 border-dashed flex flex-col items-center justify-center text-center min-h-[220px]"
            >
              <div className="w-11 h-11 rounded-full bg-ember-600/10 text-ember-400 flex items-center justify-center mb-3">
                <Plus size={18} />
              </div>
              <h4 className="font-display font-semibold text-white/60">
                Coming Soon
              </h4>
              <p className="text-white/30 text-sm mt-1.5">
                A new project is in the works.
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
