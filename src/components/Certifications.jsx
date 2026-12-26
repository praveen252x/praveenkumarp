import { Award, ScrollText } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

// Add real certificates here as they're earned — do not invent certificates.
// Each item supports: name, issuer, date, link
const CERTIFICATES = [
  {
    name: "Certificates Collection",
    issuer: "Google Drive",
    date: "View all certificates",
    link: "https://drive.google.com/drive/folders/1TR-Ic4naV6zS6hwU8IojiD-vJYKYmScL",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-28 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Certifications" />

        {CERTIFICATES.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((cert) => (
              <Reveal key={cert.name} className="glass-panel rounded-2xl p-6">
                <div className="w-9 h-9 rounded-lg bg-ember-600/15 text-ember-400 flex items-center justify-center mb-4">
                  <Award size={16} />
                </div>
                <h4 className="font-display font-semibold text-white">
                  {cert.name}
                </h4>
                <p className="text-white/50 text-sm mt-1">
                  Issued by: {cert.issuer}
                </p>
                <p className="text-white/35 text-xs mt-1">{cert.date}</p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm font-semibold text-ember-400 hover:text-ember-300"
                >
                  Open Folder
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="glass-panel rounded-3xl py-16 px-8 text-center">
            <div className="w-12 h-12 rounded-full bg-ember-600/10 text-ember-400 flex items-center justify-center mx-auto mb-4">
              <ScrollText size={20} />
            </div>
            <h3 className="font-display font-semibold text-white text-lg">
              Certificates Coming Soon
            </h3>
          </Reveal>
        )}
      </div>
    </section>
  );
}
