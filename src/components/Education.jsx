import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const ITEMS = [
  {
    degree: "B.E. Computer Science and Engineering",
    school: "Shree Venkateshwara Hi-Tech Engineering College",
    place: "Tamil Nadu, India",
    status: "Current",
    // Edit year / CGPA here once available:
    meta: "Year & CGPA — add here",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Sakthi Polytechnic College",
    place: "Tamil Nadu, India",
    status: "Completed",
    // Edit year / percentage here once available:
    meta: "Year & Percentage — add here",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Education" />

        <div className="relative max-w-2xl">
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-white/10" />
          <div className="flex flex-col gap-8">
            {ITEMS.map((item, i) => (
              <Reveal
                key={item.degree}
                delay={i * 0.1}
                className="relative pl-11"
              >
                <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-ink-950 border-2 border-ember-500 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-ember-500" />
                </div>
                <div className="glass-panel rounded-2xl p-6 hover:border-ember-500/40 transition-colors">
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
                      item.status === "Current"
                        ? "bg-ember-600/15 text-ember-400"
                        : "bg-white/[0.06] text-white/50"
                    }`}
                  >
                    {item.status}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white">
                    {item.degree}
                  </h3>
                  <p className="text-white/60 text-sm mt-1.5">{item.school}</p>
                  <p className="text-white/35 text-xs mt-1">{item.place}</p>
                  <p className="text-white/35 text-xs mt-2.5 italic">
                    {item.meta}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
