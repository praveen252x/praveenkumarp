import { Github, Linkedin, Mail } from "lucide-react";
import config from "../config.js";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.06] py-12"
      style={{ paddingBottom: "calc(3rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="font-display font-bold text-lg">
              PRAVEEN<span className="text-ember-500">.PKS</span>
            </div>
            <p className="text-white/40 text-sm mt-1.5">
              Computer Science Engineering Student
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:border-ember-500/40 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:border-ember-500/40 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${config.social.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:border-ember-500/40 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] text-center text-white/30 text-sm">
          © 2026 Praveen Kumar P. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
