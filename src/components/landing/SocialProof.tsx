"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { Users, MessageSquare, TrendingUp } from "lucide-react";

const STATS = [
  { icon: Users, value: "10,000+", label: "Investors trust us" },
  { icon: MessageSquare, value: "50,000+", label: "Questions answered" },
  { icon: TrendingUp, value: "500+", label: "Stocks analysed" },
];

export function SocialProof() {
  return (
    <section className="relative border-y border-border/50 bg-surface px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-surface-light text-accent-light">
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
