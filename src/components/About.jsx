import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const INFO = [
  { label: "Name", value: "Praveen Kumar P" },
  { label: "Field", value: "Computer Science & Engineering" },
  { label: "Location", value: "Tamil Nadu, India" },
  { label: "Education", value: "B.E. CSE" },
  { label: "Status", value: "CSE Student" },
];

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="About Me" />

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <Reveal className="space-y-5 text-white/65 leading-relaxed text-[1.02rem]">
            <p>
              I am Praveen Kumar P, a Computer Science and Engineering student from Tamil Nadu. I am
              interested in Software Development, Artificial Intelligence, Data Science, Web
              Development, and Problem Solving.
            </p>
            <p>
              I enjoy learning new technologies, building practical projects, participating in
              hackathons and coding events, and creating solutions for real-world problems.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
            {INFO.map((item) => (
              <div
                key={item.label}
                className="glass-panel rounded-2xl px-5 py-4 hover:border-ember-500/40 hover:bg-white/[0.06] transition-colors"
              >
                <div className="text-xs text-white/40 font-medium">{item.label}</div>
                <div className="font-display font-semibold text-white mt-1.5">{item.value}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
