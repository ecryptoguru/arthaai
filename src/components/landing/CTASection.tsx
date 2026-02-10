"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";

export function CTASection() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to make smarter
            <br />
            <span className="text-accent-light">investment decisions?</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            Join thousands of Indian investors using AI to research stocks.
            Start with 3 free questions — no credit card required.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-[0_0_30px_var(--color-accent-glow)]"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-lg border border-border px-6 py-3 text-sm font-medium text-muted-light transition-all hover:border-border-light hover:text-foreground"
            >
              Compare Plans
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
