"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { Reveal, Section, IconBox } from "./ui";
import Tilt from "./Tilt";
import { me, metrics, skills, tools, projects, journey, process } from "@/lib/content";

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="I study how systems fail, so I can help them hold.">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <Tilt>
            <div className="glass relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-violet/20 to-sky/20 lg:aspect-square" role="img" aria-label="Portrait placeholder showing the initials AK">
              <span className="absolute inset-8 rounded-full border border-white/40" aria-hidden />
              <span className="font-serif text-8xl text-violet">AK</span>
            </div>
          </Tilt>
        </Reveal>
        <Reveal delay={0.1} className="glass p-7 sm:p-9">
          <p className="text-lg text-ink/80">
            Most of what I know about security, I learned by breaking things on purpose in labs built for it. I study how systems fail, how an attacker moves through a network, and how an investigator rebuilds events from logs, metadata and disk images, so the evidence still stands when someone challenges it.
          </p>
          <h3 className="mt-6 font-semibold">What drives me</h3>
          <p className="mt-2 text-ink/75">
            The moment scattered artefacts become a clear timeline. That discipline, which is careful, repeatable and honest about what the evidence does and doesn’t show, is what I want to bring to defensive security and to every tool I build.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {metrics.map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-white/50 bg-white/50 p-4">
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-semibold">{v}</dd>
                <dd className="text-xs text-ink/65">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Core strengths" title="A foundation built on practice, not just theory.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.t} delay={(i % 4) * 0.06}>
            <Tilt className="h-full">
              <article className="glass lift h-full p-6">
                <IconBox>
                  <s.i size={20} />
                </IconBox>
                <h3 className="mt-4 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-ink/70">{s.d}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.c.map((c) => (
                    <li key={c} className="chip">
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Tools() {
  return (
    <Section id="tools" eyebrow="Toolkit" title="The tools I use, and what I use them for.">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {tools.map((t, i) => (
          <Reveal key={t.n} delay={(i % 6) * 0.04}>
            <Tilt className="h-full">
              <div className="glass lift flex h-full flex-col items-center p-5 text-center">
                <IconBox>
                  <t.i size={20} />
                </IconBox>
                <p className="mt-3 text-sm font-semibold">{t.n}</p>
                <p className="text-xs text-ink/65">{t.u}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="A JavaScript project from my learning journey." intro="One project, built to practise JavaScript and share what I am learning.">
      <div className="mx-auto max-w-xl">
        {projects.map((p, i) => (
          <Reveal key={p.t} delay={(i % 3) * 0.07}>
            <Tilt>
              <article className="glass lift group relative flex h-full flex-col overflow-hidden p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-violet/30 to-sky/30 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between">
                  <IconBox>
                    <p.i size={20} />
                  </IconBox>
                  <span className="chip">{p.y}</span>
                </div>
                <h3 className="relative mt-4 text-lg font-semibold">{p.t}</h3>
                <p className="relative mt-2 text-sm text-ink/70">{p.d}</p>
                <ul className="relative mt-4 flex flex-wrap gap-2">
                  {p.s.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="relative mt-4 rounded-2xl bg-white/50 p-3 text-sm">
                  <span className="font-semibold">Outcome: </span>
                  {p.o}
                </p>
                <div className="relative mt-auto flex gap-4 pt-5 text-sm font-medium text-violet">
                  <a href="#contact" className="inline-flex items-center gap-1 hover:underline">
                    Case study <ArrowUpRight size={14} aria-hidden />
                  </a>
                  <a href={me.github} className="inline-flex items-center gap-1 hover:underline">
                    GitHub <Github size={14} aria-hidden />
                  </a>
                </div>
                <div aria-hidden className="relative mt-4 h-28 overflow-hidden rounded-2xl bg-gradient-to-br from-violet/15 to-sky/20 p-3 transition duration-500 group-hover:scale-[1.03]">
                  <div className="flex h-full items-end gap-1.5">
                    {[40, 65, 50, 85, 60, 95, 70].map((_, k, a) => (
                      <span key={k} style={{ height: `${a[(k + i) % 7]}%` }} className="flex-1 rounded-t-md bg-white/70 transition-all duration-500 group-hover:bg-violet/60" />
                    ))}
                  </div>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="experience" eyebrow="Learning journey" title="From first lines of code to investigating real evidence.">
      <div className="relative grid gap-5 md:grid-cols-2">
        {journey.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 2) * 0.07}>
            <Tilt>
              <div className="glass lift flex h-full gap-4 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white" aria-label={`Step ${i + 1}`}>
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-ink/70">{d}</p>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="process" eyebrow="How I work" title="A repeatable way to solve technical problems.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {process.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 3) * 0.06}>
            <Tilt>
              <div className="glass lift h-full p-6">
                <span className="text-sm font-semibold text-violet">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-ink/70">{d}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const contacts = [
    [Mail, me.email, `mailto:${me.email}`],
    [Github, "GitHub", me.github],
    [Linkedin, "LinkedIn", me.linkedin],
    [Phone, me.phone, `tel:${me.phone.replace(/\s/g, "")}`],
  ] as const;
  return (
    <Section id="contact" eyebrow="Contact" title="Have a role, project or question in mind? Let’s talk.">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="glass p-7">
          <p className="text-ink/75">I’m open to internships, mentorship and collaboration. I reply within two working days.</p>
          <ul className="mt-6 space-y-3">
            {contacts.map(([I, l, h]) => (
              <li key={l}>
                <a href={h} className="flex items-center gap-3 text-sm font-medium hover:text-violet">
                  <IconBox>
                    <I size={18} />
                  </IconBox>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass grid gap-4 p-7 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Name
              <input required name="name" autoComplete="name" className="field mt-1" placeholder="Your name" />
            </label>
            <label className="text-sm font-medium">
              Email
              <input required type="email" name="email" autoComplete="email" className="field mt-1" placeholder="you@example.com" />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Subject
              <input required name="subject" className="field mt-1" placeholder="What is this about?" />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Message
              <textarea required name="message" rows={5} className="field mt-1" placeholder="Tell me a little about your idea or opportunity" />
            </label>
            <div className="flex items-center gap-4 sm:col-span-2">
              <button className="btn-primary group">
                Send message <Send size={16} className="transition group-hover:translate-x-1" aria-hidden />
              </button>
              <p role="status" className="text-sm text-ink/70">
                {sent && "Your email app should open with the message ready to send."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="px-5 pb-10 pt-6">
      <div className="glass mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 text-sm md:flex-row">
        <p>© {new Date().getFullYear()} Anthony Kipkoech. Building better systems, one lesson at a time.</p>
        <nav aria-label="Footer" className="flex gap-4">
          <a href="#about" className="hover:text-violet">
            About
          </a>
          <a href="#projects" className="hover:text-violet">
            Projects
          </a>
          <a href="#contact" className="hover:text-violet">
            Contact
          </a>
        </nav>
        <div className="flex gap-3">
          <a href={me.github} aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={me.linkedin} aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${me.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
