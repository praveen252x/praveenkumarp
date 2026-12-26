import { Code2, Globe, BrainCircuit, Wrench } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const GROUPS = [
  { title: "Programming", icon: Code2, items: ["Python", "Java", "SQL"] },
  {
    title: "Web Development",
    icon: Globe,
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "AI & Data",
    icon: BrainCircuit,
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Computer Vision",
    ],
  },
  { title: "Tools", icon: Wrench, items: ["GitHub", "VS Code", "Linux"] },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="My Skills" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GROUPS.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal
                key={group.title}
                delay={i * 0.06}
                className="glass-panel rounded-2xl p-6 hover:border-ember-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-ember-600/15 text-ember-400 flex items-center justify-center mb-5">
                  <Icon size={18} />
                </div>
                <h3 className="font-display font-semibold text-white mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm text-white/60 px-3 py-2 rounded-lg hover:bg-ember-600/10 hover:text-white hover:translate-x-1 transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
