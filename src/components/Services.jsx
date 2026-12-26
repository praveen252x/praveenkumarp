import { Code2, Globe2, ScanEye, Puzzle, Users } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const SERVICES = [
  {
    icon: Code2,
    title: "Software Development",
    desc: "Building practical applications and solving programming problems.",
  },
  {
    icon: Globe2,
    title: "Web Development",
    desc: "Creating responsive and modern web experiences.",
  },
  {
    icon: ScanEye,
    title: "AI & Computer Vision",
    desc: "Exploring AI-based solutions for real-world problems.",
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    desc: "Breaking complex problems into practical solutions.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Working with teams on projects, hackathons and technical events.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="What I Can Do" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                key={s.title}
                delay={i * 0.05}
                className="glass-panel rounded-2xl p-6 hover:border-ember-500/40 hover:-translate-y-1 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-600/25 to-ember-600/5 text-ember-400 flex items-center justify-center mb-5">
                  <Icon size={18} />
                </div>
                <h4 className="font-display font-semibold text-white text-[0.95rem] mb-2">
                  {s.title}
                </h4>
                <p className="text-white/50 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
