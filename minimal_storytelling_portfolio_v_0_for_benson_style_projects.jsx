"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Circle, FileText, Link as LinkIcon, Mail, Phone, Disc2, Brain, Heart, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Notes:
// - One-file portfolio you can paste into a Next.js/React project and deploy to Vercel.
// - TailwindCSS required. Uses shadcn/ui and lucide-react. Minimal, Apple-meets-Zen vibe.
// - Replace all [TODO] fields with your info/links.

const projects = [
  {
    tag: "Founder Brand · Concept Study",
    title: "ZenFounder — Apple meets Zen",
    blurb: "A founder site that opens with an enso and splits into ‘Mind’ and ‘Machine’, then reunites into one narrative.",
    highlights: [
      "60‑second narrative above the fold",
      "Framer Motion micro‑interactions",
      "Typography pairing: Inter + Spectral",
    ],
    role: "Narrative design · UI · Motion · Dev (Next.js)",
    link: "#",
  },
  {
    tag: "Landing Page · Optimization",
    title: "Nursery Story — LP Redesign for Conversions",
    blurb: "Refined hierarchy, calmer whitespace, proof modules, and focused CTAs. Elementor-compatible system.",
    highlights: [
      "Wire→Visual→Prototype in 48h",
      "Above‑the‑fold clarity score",
      "Trust & friction audit",
    ],
    role: "UX · Copy system · Design system",
    link: "#",
  },
  {
    tag: "Framework · Downloadable Asset",
    title: "Limitless Life Framework — Visual System",
    blurb: "Turned a philosophy into a scannable one‑pager and interactive explainer with collapsible depth.",
    highlights: [
      "Iconic enso motif",
      "Expandable sections ↗ depth",
      "PDF + web component",
    ],
    role: "Info architecture · Brand grammar · Components",
    link: "#",
  },
  {
    tag: "SaaS Founder · Personal OS",
    title: "Founder OS — Quiet Power Website",
    blurb: "A minimal site for an AI entrepreneur: real persona, proof through action, zero fluff.",
    highlights: [
      "Case‑study not chest‑thump",
      "Values shown via decisions",
      "Fast & accessible (LCP <1.5s)",
    ],
    role: "Story strategy · UI · Next.js · A11y",
    link: "#",
  },
];

const values = [
  { icon: <Brain className="w-4 h-4" />, name: "Shoshin", line: "Beginner’s mind in every sprint." },
  { icon: <Heart className="w-4 h-4" />, name: "Compassion", line: "Design for human energy, not vanity metrics." },
  { icon: <Cpu className="w-4 h-4" />, name: "Precision", line: "Minimalism earned by thought, not trend." },
];

export default function PortfolioZenV0() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#EAEAEA] antialiased">
      {/* Top Nav */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Disc2 className="w-5 h-5" />
          <span className="tracking-tight">mrbuddhu — design/dev</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm opacity-80">
          <a href="#work" className="hover:opacity-100">Work</a>
          <a href="#approach" className="hover:opacity-100">Approach</a>
          <a href="#contact" className="hover:opacity-100">Contact</a>
        </div>
      </header>

      {/* Hero / Enso */}
      <section className="relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-6 pt-16 pb-8"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl tracking-tight leading-tight">
                Minimal websites that feel like <span className="italic">meditation</span>—
                and convert like <span className="italic">machines</span>.
              </h1>
              <p className="mt-5 text-sm md:text-base opacity-80 max-w-prose">
                I craft founder brands and landing pages that tell a 60‑second story, then invite deeper exploration.
                Apple‑level calm. Zen‑level intent. Modern stack. No fluff.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild className="rounded-2xl px-5">
                  <a href="#work">See selected work</a>
                </Button>
                <Button asChild variant="secondary" className="rounded-2xl px-5">
                  <a href="#contact">Start a project</a>
                </Button>
              </div>
              <div className="mt-6 flex gap-4 text-xs opacity-70">
                <span>Next.js</span>
                <span>Framer Motion</span>
                <span>Tailwind</span>
                <span>Elementor‑friendly systems</span>
              </div>
            </div>
            <div className="relative h-56 md:h-72">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 rounded-full border border-zinc-700/80"
              />
              <motion.div
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* Enso circle via CSS */}
                <div className="w-44 h-44 md:w-60 md:h-60 rounded-full border-2 border-zinc-500/60 [mask-image:radial-gradient(circle,black_60%,transparent_61%)]" />
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs uppercase tracking-[0.2em] opacity-60">enso — imperfect yet complete</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section id="approach" className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-4">
          {values.map((v, i) => (
            <Card key={i} className="bg-[#111] border-zinc-800 rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700">{v.icon}</span>
                  {v.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-80">{v.line}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl tracking-tight">Selected Work & Concept Studies</h2>
          <span className="text-xs opacity-60">v0 — honest preview, no fluff</span>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {projects.map((p, idx) => (
            <Card key={idx} className="group bg-[#0E0E0E] border-zinc-800 rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <div className="text-[10px] tracking-wide uppercase opacity-60">{p.tag}</div>
                <CardTitle className="text-xl">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700/60 mb-4 relative overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    {/* Placeholder thumbnail with subtle grid */}
                    <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="absolute bottom-3 right-3 text-[10px] px-2 py-1 bg-black/30 rounded-full border border-zinc-700/50">preview</div>
                  </motion.div>
                </div>
                <p className="text-sm opacity-85 mb-3">{p.blurb}</p>
                <ul className="text-xs opacity-70 space-y-1 mb-4 list-disc pl-5">
                  {p.highlights.map((h, i) => (<li key={i}>{h}</li>))}
                </ul>
                <div className="flex flex-wrap items-center gap-2 text-xs opacity-70 mb-4">
                  <span className="px-2 py-1 rounded-full bg-zinc-900 border border-zinc-700/60">{p.role}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Button asChild variant="ghost" className="h-8 px-2">
                    <a href={p.link}><LinkIcon className="w-4 h-4 mr-1" />View</a>
                  </Button>
                  <Button asChild variant="ghost" className="h-8 px-2">
                    <a href="#contact"><FileText className="w-4 h-4 mr-1" />Case notes</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Micro-pitch for Benson */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <Card className="bg-[#0E0E0E] border-zinc-800 rounded-3xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="text-[10px] tracking-wide uppercase opacity-60">Tailored Note</div>
                <h3 className="text-xl md:text-2xl mt-1">For Benson Sung — a site that feels like a temple, works like a tool.</h3>
                <p className="text-sm opacity-80 mt-2 max-w-prose">
                  I’ll translate the Limitless Life Framework into a 60‑second story with two pathways — <span className="italic">Mind</span> & <span className="italic">Machine</span> — that merge via an enso interaction. Minimal, profound, and genuinely useful.
                </p>
              </div>
              <div className="shrink-0">
                <Button asChild className="rounded-2xl">
                  <a href="#contact"><Sparkles className="w-4 h-4 mr-2" />Propose this concept</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl tracking-tight">Let’s build a digital philosophy.</h3>
            <p className="text-sm opacity-80 mt-2 max-w-prose">
              I design and develop minimalist, story‑driven sites for founders. Send your vision and we’ll turn it into a focused, living system.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a className="flex items-center gap-2 opacity-85 hover:opacity-100" href="mailto:[TODO:your@email]">
                <Mail className="w-4 h-4" /> [TODO] your@email
              </a>
              <a className="flex items-center gap-2 opacity-85 hover:opacity-100" href="tel:[TODO:phone]">
                <Phone className="w-4 h-4" /> [TODO] +91‑xxx‑xx
              </a>
            </div>
          </div>
          <Card className="bg-[#0E0E0E] border-zinc-800 rounded-3xl">
            <CardContent className="p-6">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <input className="bg-[#0C0C0C] border border-zinc-800 rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600" placeholder="Your name" />
                  <input className="bg-[#0C0C0C] border border-zinc-800 rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600" placeholder="Email" />
                </div>
                <input className="bg-[#0C0C0C] border border-zinc-800 rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600" placeholder="Project goal in one line" />
                <textarea rows={4} className="bg-[#0C0C0C] border border-zinc-800 rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600" placeholder="Describe your vision (or paste a brief)" />
                <Button type="button" className="rounded-2xl w-full">Send</Button>
                <div className="text-[10px] text-center opacity-60">*Form stub in v0 — wire to your email or CRM.</div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-6 py-8 text-xs opacity-70 flex items-center justify-between">
          <div>© {new Date().getFullYear()} mrbuddhu — Sanganak</div>
          <div className="flex items-center gap-4">
            <a className="hover:opacity-100" href="[TODO:portfolio]">Portfolio</a>
            <a className="hover:opacity-100" href="[TODO:linkedin]">LinkedIn</a>
            <a className="hover:opacity-100" href="[TODO:x]">X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
