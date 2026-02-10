"use client";

import { Bot, BarChart3, Shield, Zap } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: Bot,
    title: "AI Analysis",
    description: "Chat with our AI agent to get deep stock analysis, fundamentals, and technical insights.",
    accent: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-400",
    borderColor: "group-hover:border-blue-500/30",
  },
  {
    icon: BarChart3,
    title: "Market Insights",
    description: "Real-time data and trends from the Indian stock market at your fingertips.",
    accent: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-400",
    borderColor: "group-hover:border-emerald-500/30",
  },
  {
    icon: Shield,
    title: "Trusted Research",
    description: "Data-driven recommendations backed by comprehensive market analysis.",
    accent: "from-amber-500/10 to-amber-600/5",
    iconColor: "text-amber-400",
    borderColor: "group-hover:border-amber-500/30",
  },
  {
    icon: Zap,
    title: "Instant Answers",
    description: "Get answers in seconds. No more scrolling through endless reports and articles.",
    accent: "from-rose-500/10 to-rose-600/5",
    iconColor: "text-rose-400",
    borderColor: "group-hover:border-rose-500/30",
  },
];

export function Features() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Everything you need to research smarter
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
              Powerful tools designed for Indian retail investors who want an edge.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <FadeIn key={feature.title} delay={0.1 * i}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors ${feature.borderColor}`}
              >
                {/* Gradient bg */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${feature.accent} opacity-0 transition-opacity group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-light ${feature.iconColor}`}>
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
