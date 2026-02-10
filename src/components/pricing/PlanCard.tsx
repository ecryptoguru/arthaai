"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PlanCardProps {
  name: string;
  price: number;
  monthlyLimit: number;
  features: readonly string[];
  popular?: boolean;
  current?: boolean;
  index: number;
}

export function PlanCard({
  name,
  price,
  monthlyLimit,
  features,
  popular = false,
  current = false,
  index,
}: PlanCardProps) {
  const isFree = price === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border p-6 transition-colors",
        popular
          ? "border-accent/50 bg-surface shadow-[0_0_40px_var(--color-accent-glow)]"
          : "border-border bg-surface hover:border-border-light"
      )}
    >
      {popular && (
        <div className="absolute top-0 right-0 rounded-bl-lg bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          Popular
        </div>
      )}

      {/* Plan Name */}
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-light">
        {name}
      </h3>

      {/* Price */}
      <div className="mt-4 flex items-baseline gap-1">
        {isFree ? (
          <span className="text-3xl font-bold tracking-tight text-foreground">Free</span>
        ) : (
          <>
            <span className="text-sm text-muted">₹</span>
            <span className="text-3xl font-bold tracking-tight text-foreground">{price}</span>
            <span className="text-sm text-muted">/ month</span>
          </>
        )}
      </div>

      {/* Limit */}
      <p className="mt-2 text-xs text-muted">
        {monthlyLimit} AI analyses {isFree ? "total" : "per month"}
      </p>

      {/* Divider */}
      <div className="my-6 h-px bg-border" />

      {/* Features */}
      <ul className="flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-xs text-muted-light">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-6">
        {current ? (
          <div className="flex items-center justify-center rounded-lg border border-border bg-surface-light px-4 py-2.5 text-xs font-medium text-muted">
            Current Plan
          </div>
        ) : (
          <Link
            href={isFree ? "/sign-up" : "/sign-up"}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
              popular
                ? "bg-accent text-white hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]"
                : "border border-border bg-surface-light text-foreground hover:border-border-light hover:bg-surface"
            )}
          >
            {isFree ? "Get Started" : `Upgrade to ${name}`}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}
