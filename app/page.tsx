"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Circle, FileText, Link as LinkIcon, Mail, Phone, Disc2, Brain, Heart, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const projects = [
  {
    tag: "Current Venture · AI Innovation",
    title: "AI-Powered Business Solutions",
    blurb: "Building next-generation AI tools that help businesses scale while maintaining human-centric values.",
    highlights: [
      "Machine learning optimization",
      "Ethical AI development",
      "Scalable business applications",
    ],
    role: "Founder · AI Strategy · Product Development",
    link: "#",
  },
  {
    tag: "Personal Practice · Daily Ritual",
    title: "Mindful Entrepreneurship",
    blurb: "Integrating Buddhist principles into business decisions and daily operations.",
    highlights: [
      "Daily meditation practice",
      "Mindful decision-making",
      "Balanced work-life integration",
    ],
    role: "Personal Philosophy · Leadership · Wellness",
    link: "#",
  },
  {
    tag: "Framework · Life Philosophy",
    title: "Limitless Life Framework",
    blurb: "A comprehensive approach to living that balances ambition with inner peace.",
    highlights: [
      "18 core life principles",
      "Practical daily applications",
      "Downloadable guide available",
    ],
    role: "Author · Philosophy · Life Design",
    link: "#",
  },
  {
    tag: "Lifestyle · Physical & Mental",
    title: "Hybrid Athlete Journey",
    blurb: "Combining strength training, endurance, and mindfulness for peak performance.",
    highlights: [
      "Cross-training methodology",
      "Mental resilience building",
      "Sustainable fitness approach",
    ],
    role: "Athlete · Wellness · Performance",
    link: "#",
  },
];

const values = [
  { icon: <Brain className="w-4 h-4" />, name: "Shoshin", line: "Beginner's mind in every venture and practice." },
  { icon: <Heart className="w-4 h-4" />, name: "Balance", line: "Success without fulfillment is the ultimate failure." },
  { icon: <Cpu className="w-4 h-4" />, name: "Integration", line: "Ancient wisdom meets modern innovation." },
];

export default function PortfolioZenV0() {
  return (
    <div className="min-h-screen bg-[hsl(var(--zen-bg))] text-[hsl(var(--zen-fg))] antialiased">
             {/* Top Nav */}
       <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
         <div className="flex items-center gap-3">
           <div className="relative">
             <img 
               src="https://media.contra.com/image/upload/w_100,h_100,q_auto:good,c_fill/q3m9vp2yos8h6xnbcejd.avif" 
               alt="Benson Sung" 
               className="w-10 h-10 rounded-full object-cover border border-[hsl(var(--zen-border))]"
             />
             <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[hsl(var(--zen-bg))]"></div>
           </div>
           <span className="tracking-tight">Benson Sung — Buddhist Entrepreneur</span>
         </div>
        <div className="hidden md:flex items-center gap-6 text-sm opacity-80">
          <a href="#work" className="hover:opacity-100">Ventures</a>
          <a href="#approach" className="hover:opacity-100">Philosophy</a>
          <a href="#contact" className="hover:opacity-100">Connect</a>
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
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
                Buddhist entrepreneur building <span className="italic">AI ventures</span>—
                while maintaining <span className="italic">balance</span> across all dimensions of life.
              </h1>
              <p className="mt-5 text-sm md:text-base opacity-80 max-w-prose">
                I live by the Limitless Life Framework—where ancient wisdom meets modern innovation. 
                Hybrid athlete, daily meditator, manga enthusiast, and Gunpla craftsman who believes success without fulfillment is the ultimate failure.
              </p>
                             <div className="mt-6 flex flex-wrap items-center gap-3">
                 <Button asChild className="rounded-2xl px-5">
                   <a href="#work">Explore Ventures</a>
                 </Button>
                 <Button asChild variant="secondary" className="rounded-2xl px-5">
                   <a href="#contact">Get Framework</a>
                 </Button>
               </div>
                             <div className="mt-6 flex gap-4 text-xs opacity-70">
                 <span>AI Entrepreneurship</span>
                 <span>Buddhist Practice</span>
                 <span>Hybrid Athletics</span>
                 <span>Mindful Living</span>
               </div>
            </div>
                         <div className="relative h-56 md:h-72">
               <motion.div
                 initial={{ scale: 0.9, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 transition={{ duration: 1 }}
                 className="absolute inset-0 rounded-full border border-zinc-300/80 dark:border-zinc-700/80"
               />
               <motion.div
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 2, ease: "easeInOut" }}
                 className="absolute inset-0 flex items-center justify-center"
               >
                 {/* Profile image with enso overlay */}
                 <div className="relative w-44 h-44 md:w-60 md:h-60">
                   <img 
                     src="https://media.contra.com/image/upload/w_100,h_100,q_auto:good,c_fill/q3m9vp2yos8h6xnbcejd.avif" 
                     alt="Benson Sung" 
                     className="w-full h-full rounded-full object-cover"
                   />
                   <div className="absolute inset-0 rounded-full border-2 border-zinc-400/60 dark:border-zinc-500/60 [mask-image:radial-gradient(circle,black_60%,transparent_61%)]" />
                 </div>
               </motion.div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-xs uppercase tracking-[0.2em] opacity-60">enso — imperfect yet complete</span>
               </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Philosophy */}
      <section id="approach" className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-4">
          {values.map((v, i) => (
            <Card key={i} className="bg-[hsl(var(--zen-card))] border-[hsl(var(--zen-border))] rounded-2xl">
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

      {/* Ventures */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl tracking-tight">Current Ventures & Practices</h2>
          <span className="text-xs opacity-60">Where ambition meets inner peace</span>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {projects.map((p, idx) => (
            <Card key={idx} className="group bg-[hsl(var(--zen-card))] border-[hsl(var(--zen-border))] rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <div className="text-[10px] tracking-wide uppercase opacity-60">{p.tag}</div>
                <CardTitle className="text-xl">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-300/60 dark:border-zinc-700/60 mb-4 relative overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    {/* Placeholder thumbnail with subtle grid */}
                    <div className="absolute inset-0 [background-image:radial-gradient(rgba(0,0,0,0.06)_1px,transparent_1px)] dark:[background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="absolute bottom-3 right-3 text-[10px] px-2 py-1 bg-white/80 dark:bg-black/30 rounded-full border border-zinc-300/50 dark:border-zinc-700/50">preview</div>
                  </motion.div>
                </div>
                <p className="text-sm opacity-85 mb-3">{p.blurb}</p>
                <ul className="text-xs opacity-70 space-y-1 mb-4 list-disc pl-5">
                  {p.highlights.map((h, i) => (<li key={i}>{h}</li>))}
                </ul>
                <div className="flex flex-wrap items-center gap-2 text-xs opacity-70 mb-4">
                  <span className="px-2 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-300/60 dark:border-zinc-700/60">{p.role}</span>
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

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <Card className="bg-[hsl(var(--zen-card))] border-[hsl(var(--zen-border))] rounded-3xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="text-[10px] tracking-wide uppercase opacity-60">About Me</div>
                <h3 className="text-xl md:text-2xl mt-1">From immigrant struggles to entrepreneurial success</h3>
                <p className="text-sm opacity-80 mt-2 max-w-prose">
                  I'm Benson — a Buddhist entrepreneur who builds businesses while maintaining balance across all dimensions of life. I'm a hybrid athlete, daily meditator, manga enthusiast, and Gunpla craftsman who believes success without fulfillment is the ultimate failure.
                </p>
              </div>
              <div className="shrink-0">
                <Button asChild className="rounded-2xl">
                  <a href="#contact"><Sparkles className="w-4 h-4 mr-2" />Download Framework</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Connect */}
      <section id="contact" className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl tracking-tight">Let's build something meaningful together.</h3>
            <p className="text-sm opacity-80 mt-2 max-w-prose">
              Whether you're interested in AI ventures, mindful entrepreneurship, or the Limitless Life Framework, I'm always open to meaningful collaborations and conversations.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a className="flex items-center gap-2 opacity-85 hover:opacity-100" href="mailto:benson@bensonsung.com">
                <Mail className="w-4 h-4" /> benson@bensonsung.com
              </a>
              <a className="flex items-center gap-2 opacity-85 hover:opacity-100" href="https://linkedin.com/in/bensonsung">
                <Phone className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
          <Card className="bg-[hsl(var(--zen-card))] border-[hsl(var(--zen-border))] rounded-3xl">
            <CardContent className="p-6">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <input className="bg-[hsl(var(--zen-card))] border border-[hsl(var(--zen-border))] rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600 dark:focus:border-zinc-400" placeholder="Your name" />
                  <input className="bg-[hsl(var(--zen-card))] border border-[hsl(var(--zen-border))] rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600 dark:focus:border-zinc-400" placeholder="Email" />
                </div>
                <input className="bg-[hsl(var(--zen-card))] border border-[hsl(var(--zen-border))] rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600 dark:focus:border-zinc-400" placeholder="What brings you here?" />
                <textarea rows={4} className="bg-[hsl(var(--zen-card))] border border-[hsl(var(--zen-border))] rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-zinc-600 dark:focus:border-zinc-400" placeholder="Share your thoughts or ask a question" />
                <Button type="button" className="rounded-2xl w-full">Send</Button>
                <div className="text-[10px] text-center opacity-60">*Form stub in v0 — wire to your email or CRM.</div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--zen-border))]/60">
        <div className="max-w-6xl mx-auto px-6 py-8 text-xs opacity-70 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Benson Sung — Living the Limitless Life</div>
          <div className="flex items-center gap-4">
            <a className="hover:opacity-100" href="https://linkedin.com/in/bensonsung">LinkedIn</a>
            <a className="hover:opacity-100" href="https://x.com/bensonsung">X</a>
            <a className="hover:opacity-100" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
