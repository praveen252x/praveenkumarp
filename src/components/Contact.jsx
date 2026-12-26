import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import config from "../config.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend wired up yet — falls back to opening the visitor's email
    // client with the message pre-filled. Swap in Formspree / EmailJS /
    // your own API route here when you're ready to collect messages directly.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${config.social.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-28 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Let's Build Something" kicker="Have an idea, project, or opportunity? Let's connect." />

        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal as="form" className="glass-panel rounded-3xl p-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm text-white/60 mb-2 font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-ember-500 focus:bg-ember-600/[0.05] outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-white/60 mb-2 font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-ember-500 focus:bg-ember-600/[0.05] outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-white/60 mb-2 font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your idea or opportunity..."
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-ember-500 focus:bg-ember-600/[0.05] outline-none transition-colors resize-y"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-ember-gradient text-ink-950 shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <Send size={15} /> Send Message
            </button>
            <p className="text-xs text-white/30">
              This form opens your email client with the message pre-filled. Connect a form backend
              to send messages directly.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-2xl px-6 py-5 flex items-center gap-4 hover:border-ember-500/40 hover:bg-white/[0.06] transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-ember-600/15 text-ember-400 flex items-center justify-center">
                <Github size={17} />
              </span>
              <div>
                <div className="text-xs text-white/40">GitHub</div>
                <div className="text-sm text-white font-medium mt-0.5">github.com/YOUR_GITHUB</div>
              </div>
            </a>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-2xl px-6 py-5 flex items-center gap-4 hover:border-ember-500/40 hover:bg-white/[0.06] transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-ember-600/15 text-ember-400 flex items-center justify-center">
                <Linkedin size={17} />
              </span>
              <div>
                <div className="text-xs text-white/40">LinkedIn</div>
                <div className="text-sm text-white font-medium mt-0.5">linkedin.com/in/YOUR_LINKEDIN</div>
              </div>
            </a>
            <a
              href={`mailto:${config.social.email}`}
              className="glass-panel rounded-2xl px-6 py-5 flex items-center gap-4 hover:border-ember-500/40 hover:bg-white/[0.06] transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-ember-600/15 text-ember-400 flex items-center justify-center">
                <Mail size={17} />
              </span>
              <div>
                <div className="text-xs text-white/40">Email</div>
                <div className="text-sm text-white font-medium mt-0.5">{config.social.email}</div>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
