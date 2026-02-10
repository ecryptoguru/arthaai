"use client";

import { Bot, Send, Lock } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import Link from "next/link";

export function ChatPlaceholder() {
  // TODO: Replace with real auth check in Phase 2
  const isSignedIn = true;

  if (!isSignedIn) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-24">
        <FadeIn>
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface">
              <Lock className="h-7 w-7 text-muted" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Sign in to continue</h1>
            <p className="mt-3 text-sm text-muted">
              You need to be logged in and have a verified email to use ArthaAI chat.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/sign-in"
                className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-muted-light transition-all hover:border-border-light hover:text-foreground"
              >
                Create Account
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] flex-col pt-24">
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <FadeIn>
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface">
              <Bot className="h-7 w-7 text-accent-light" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Ask Anything. <span className="text-accent-light">Ask ArthaAI.</span>
            </h1>
            <p className="mt-3 text-sm text-muted">
              Enter the name of the stock you want to analyse.
            </p>

            {/* Sample prompts */}
            <div className="mx-auto mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
              {[
                "Is Reliance a good buy right now?",
                "Analyse TCS fundamentals",
                "Compare HDFC Bank vs ICICI Bank",
                "What are the best IT stocks?",
              ].map((prompt) => (
                <button
                  key={prompt}
                  className="rounded-lg border border-border bg-surface p-3 text-left text-xs text-muted-light transition-all hover:border-border-light hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Chat Input */}
      <div className="sticky bottom-0 bg-background/80 backdrop-blur-xl">
        <div className="px-4 pt-0 pb-32">
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-border bg-surface p-2">
          <input
            type="text"
            placeholder="Enter the name of the stock you want to analyse..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none"
          />
          <button
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white transition-all hover:bg-accent-light"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-muted">
            AI can make mistakes. Check important information.
          </p>
        </div>
        <div className="border-t border-border/50" />
      </div>
    </div>
  );
}
