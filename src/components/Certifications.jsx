import { Award, ScrollText } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import csiCertificate from "../assets/certificates/Csi.png";
import excelCertificate from "../assets/certificates/Excel.png";
import jpCertificate from "../assets/certificates/Jp.jpg";
import sathyabamaCertificate from "../assets/certificates/Sathyabama.pdf";
import sathyabamaPreview from "../assets/certificates/Sathyabama.png";

// Add real certificates here as they're earned — do not invent certificates.
// Each item supports: name, issuer, date, image, link
const CERTIFICATES = [
  {
    name: "SPARKATHON-2K26",
    issuer: "CSI College of Engineering Ketti",
    date: "July-August 2026",
    image: csiCertificate,
    link: csiCertificate,
  },
  {
    name: "ANALYTHION 2026",
    issuer: "Excel Engineering College",
    date: "September 2026",
    image: excelCertificate,
    link: excelCertificate,
  },
  {
    name: "INNOVYXA 2K26 - AI Hackathon",
    issuer: "J.P. College of Engineering",
    date: "September 2026",
    image: jpCertificate,
    link: jpCertificate,
  },
  {
    name: "AI IGNITE",
    issuer: "Sathyabama University",
    date: "2026",
    image: sathyabamaPreview,
    link: sathyabamaCertificate,
    highlightIssuer: true,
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
                {cert.image ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-4 overflow-hidden rounded-xl border border-white/10"
                    aria-label={`View ${cert.name} certificate`}
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.name} certificate`}
                      className="w-full aspect-[4/3] object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </a>
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-ember-600/15 text-ember-400 flex items-center justify-center mb-4">
                    <Award size={16} />
                  </div>
                )}
                <h4 className="font-display font-semibold text-white">
                  {cert.name}
                </h4>
                <p className="text-white/50 text-sm mt-1">
                  Issued by:{" "}
                  {cert.highlightIssuer ? (
                    <span className="font-semibold text-ember-400">
                      {cert.issuer}
                    </span>
                  ) : (
                    cert.issuer
                  )}
                </p>
                <p className="text-white/35 text-xs mt-1">{cert.date}</p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm font-semibold text-ember-400 hover:text-ember-300"
                >
                  View Certificate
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
