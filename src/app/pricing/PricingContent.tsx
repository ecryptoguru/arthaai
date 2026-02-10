"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { PlanCard } from "@/components/pricing/PlanCard";
import { PLAN_CONFIG } from "@/lib/plans";
import { MessageSquare, HelpCircle } from "lucide-react";

const PLANS = [
  { key: "FREE" as const, popular: false },
  { key: "PRO" as const, popular: true },
  { key: "ELITE" as const, popular: false },
];

const FAQS = [
  {
    q: "What happens when I run out of questions?",
    a: "You'll be prompted to upgrade your plan. Your chat history is preserved, and you can continue once you upgrade or wait for the monthly reset (paid plans).",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. Cancel anytime from your profile. You'll retain access until the end of your billing period.",
  },
  {
    q: "What stocks does ArthaAI cover?",
    a: "ArthaAI covers all NSE and BSE listed stocks, including IPOs, ETFs, and mutual funds listed on Indian exchanges.",
  },
  {
    q: "Is my payment information secure?",
    a: "Absolutely. We use Stripe for payment processing. We never store your card details on our servers.",
  },
];

export function PricingContent() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-accent/5 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-light">
              <MessageSquare className="h-3 w-3" />
              Simple, transparent pricing
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Pick the plan that
              <br />
              <span className="text-accent-light">fits your research</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">
              Start free with 3 AI analyses. Upgrade when you need more power.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
          {PLANS.map((plan, i) => {
            const config = PLAN_CONFIG[plan.key];
            return (
              <PlanCard
                key={plan.key}
                name={config.name}
                price={config.price}
                monthlyLimit={config.monthlyLimit}
                features={config.features}
                popular={plan.popular}
                index={i}
              />
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border/50 bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <div className="flex items-center justify-center gap-2 text-center">
              <HelpCircle className="h-5 w-5 text-accent-light" />
              <h2 className="text-xl font-bold text-foreground">
                Frequently asked questions
              </h2>
            </div>
          </FadeIn>
          <div className="mt-10 space-y-6">
            {FAQS.map((faq, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <div className="rounded-xl border border-border bg-background p-5">
                  <h3 className="text-sm font-semibold text-foreground">{faq.q}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{faq.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
