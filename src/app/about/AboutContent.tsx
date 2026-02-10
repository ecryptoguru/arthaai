"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { Target, Eye, Lightbulb, Users } from "lucide-react";
import { motion } from "framer-motion";

const VALUES = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Democratize stock market research for every Indian investor, not just the privileged few.",
    color: "text-blue-400",
  },
  {
    icon: Eye,
    title: "Transparency First",
    description: "AI-generated insights are clearly presented with data sources and confidence levels.",
    color: "text-emerald-400",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Leveraging cutting-edge AI to simplify complex financial data into actionable insights.",
    color: "text-amber-400",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a community of informed investors who make data-driven decisions.",
    color: "text-rose-400",
  },
];

const TIMELINE = [
  { year: "2025", event: "ArthaAI concept born — AI meets Indian stock research" },
  { year: "2025", event: "Beta launch with 500+ early adopters" },
  { year: "2026", event: "Public launch with Pro & Elite plans" },
  { year: "2026", event: "10,000+ investors trust ArthaAI" },
];

export function AboutContent() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-accent/5 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-light">
              About ArthaAI
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Making stock research
              <br />
              <span className="text-accent-light">accessible to everyone</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
              ArthaAI was built with a simple belief: every Indian investor deserves
              access to institutional-grade stock research. Our AI agent analyses
              fundamentals, technicals, and market sentiment — so you can make
              informed decisions in seconds.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border/50 bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
              What drives us
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {VALUES.map((value, i) => (
              <FadeIn key={value.title} delay={0.1 * i}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-border-light"
                >
                  <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-light ${value.color}`}>
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{value.description}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
              Our journey
            </h2>
          </FadeIn>
          <div className="mt-12 space-y-0">
            {TIMELINE.map((item, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="flex gap-6 pb-8">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-xs font-bold text-accent-light">
                      {i + 1}
                    </div>
                    {i < TIMELINE.length - 1 && (
                      <div className="mt-2 h-full w-px bg-border" />
                    )}
                  </div>
                  <div className="pt-1">
                    <span className="text-xs font-medium text-accent-light">{item.year}</span>
                    <p className="mt-1 text-sm text-muted-light">{item.event}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border/50 bg-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <h2 className="text-xl font-bold text-foreground">
              Ready to try ArthaAI?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Start with 3 free AI analyses. No credit card required.
            </p>
            <a
              href="/sign-up"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]"
            >
              Get Started Free
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
