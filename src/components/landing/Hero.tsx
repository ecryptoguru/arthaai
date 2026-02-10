"use client";

import Link from "next/link";
import { ArrowRight, Search, Mic } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      {/* Background grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-muted) 1px, transparent 1px), linear-gradient(90deg, var(--color-muted) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <FadeIn delay={0}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-light">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            AI-Powered Stock Research for India
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn delay={0.1}>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-7xl">
            Your AI brain for
            <br />
            <span className="bg-linear-to-r from-accent-light to-accent bg-clip-text text-transparent">
              stock market
            </span>{" "}
            research
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Get intelligent insights, real-time analysis, and AI-powered
            recommendations for smarter investment decisions.
          </p>
        </FadeIn>

        {/* Search Bar CTA */}
        <FadeIn delay={0.3}>
          <div className="mx-auto mt-10 max-w-lg">
            <div className="group relative flex items-center rounded-xl border border-border bg-surface p-1.5 transition-all focus-within:border-accent/50 focus-within:shadow-[0_0_30px_var(--color-accent-glow)] hover:border-border-light">
              <div className="flex items-center gap-2 pl-3">
                <Search className="h-4 w-4 text-muted" />
                <span className="hidden text-xs font-medium text-accent-light sm:inline">
                  Search
                </span>
                <span className="hidden text-xs text-muted sm:inline">|</span>
              </div>
              <input
                type="text"
                readOnly
                placeholder="Search stocks, IPOs, or ask anything..."
                className="flex-1 bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none cursor-pointer"
                onClick={() => {
                  window.location.href = "/chat";
                }}
              />
              <button
                onClick={() => {
                  window.location.href = "/chat";
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white transition-all hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]"
                aria-label="Start searching"
              >
                <Mic className="h-4 w-4" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Secondary CTAs */}
        <FadeIn delay={0.4}>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-border-light hover:bg-surface-light"
            >
              Start Analysing
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              View Pricing
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Floating dots decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-accent/20"
            style={{
              top: `${20 + i * 12}%`,
              left: `${5 + i * 15}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>
    </section>
  );
}
