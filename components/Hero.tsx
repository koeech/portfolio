"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "./ui";
import { highlights, me } from "@/lib/content";
import { withBase } from "@/lib/paths";
import HeroVisual from "./HeroVisual";
import Tilt from "./Tilt";

export default function Hero({ hasCv }: { hasCv: boolean }) {
  const reduce = useReducedMotion();

  return (
    <section id="home" aria-labelledby="hero-h" className="relative scroll-mt-24 pb-10 pt-12 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <p className="eyebrow">Hello, I’m</p>
          <h1 id="hero-h" className="mt-3 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Anthony
            <br />
            Kipkoech
          </h1>
          <p className="mt-4 font-serif text-3xl text-violet sm:text-4xl">{me.title}</p>
          <p className="mt-6 max-w-lg text-lg text-ink/75">
            I study how systems fail and how evidence survives scrutiny. Then I build practical, secure tools from what I learn.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {["Evidence handling", "Network analysis", "Secure coding"].map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View projects <ArrowUpRight size={16} aria-hidden />
            </a>
            {hasCv && (
              <a href={withBase("/cv.pdf")} download className="btn-ghost">
                Download CV <Download size={16} aria-hidden />
              </a>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <HeroVisual />
        </Reveal>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.07}>
            <Tilt>
              <div className="glass lift h-full p-5">
                <span className="text-sm font-semibold text-violet">{n}</span>
                <h2 className="mt-1 font-semibold">{t}</h2>
                <p className="mt-1 text-sm text-ink/70">{d}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        className="mx-auto mt-12 flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-ink/55"
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll <ArrowDown size={14} aria-hidden />
      </motion.a>
    </section>
  );
}
