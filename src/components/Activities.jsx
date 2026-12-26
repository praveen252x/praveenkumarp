import { Trophy } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const CATEGORIES = [
  "Hackathons",
  "Coding Events",
  "Workshops",
  "Paper Presentations",
];

// Add real entries here as they happen — do not invent achievements.
// Each item supports: eventName, organization, date, project, role, result, certificate
const ACTIVITIES = [
  {
    eventName: "ANALYTHION 2026",
    organization: "CSI College of Engineering, Ketti",
    date: "03-09-2026",
    result: "Participant",
  },
  {
    eventName: "SPARKATHON-2K26",
    organization: "Excel College of Engineering",
    date: "31-07-2026 to 01-08-2026",
    result: "Participant",
  },
  {
    eventName: "Sathyabama 24-Hour Hackathon",
    organization: "Sathyabama University",
    date: "",
    result: "Participant",
  },
  {
    eventName: "PPT / Paper Presentation",
    organization: "Excel College of Engineering",
    date: "",
    result: "Participant",
  },
  {
    eventName: "PPT / Paper Presentation",
    organization: "Adithya Institute of Technology",
    date: "",
    result: "Participant",
  },
];

export default function Activities() {
  return (
    <section
      id="activities"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Hackathons & Activities" />

        <Reveal className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="text-sm px-4 py-2 rounded-full glass-panel text-white/60"
            >
              {cat}
            </span>
          ))}
        </Reveal>

        {ACTIVITIES.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-5">
            {ACTIVITIES.map((item) => (
              <Reveal
                key={item.eventName}
                className="glass-panel rounded-2xl p-6"
              >
                <h4 className="font-display font-semibold text-white">
                  {item.eventName}
                </h4>
                <p className="text-white/50 text-sm mt-1">
                  {item.organization}
                </p>
                <p className="text-white/35 text-xs mt-1">{item.date}</p>
                {item.project && (
                  <p className="text-white/60 text-sm mt-3">
                    Project: {item.project}
                  </p>
                )}
                {item.role && (
                  <p className="text-white/60 text-sm">Role: {item.role}</p>
                )}
                {item.result && (
                  <p className="text-white/60 text-sm">Result: {item.result}</p>
                )}
                {item.certificate && (
                  <a
                    href={item.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-sm font-semibold text-ember-400 hover:text-ember-300"
                  >
                    View Certificate
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="glass-panel rounded-3xl py-16 px-8 text-center">
            <div className="w-12 h-12 rounded-full bg-ember-600/10 text-ember-400 flex items-center justify-center mx-auto mb-4">
              <Trophy size={20} />
            </div>
            <h3 className="font-display font-semibold text-white text-lg">
              Activities Coming Soon
            </h3>
            <p className="text-white/45 text-sm mt-2 max-w-md mx-auto">
              Hackathons, coding events, workshops and paper presentations will
              be listed here as they're added.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
