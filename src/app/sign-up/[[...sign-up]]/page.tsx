import type { Metadata } from "next";
import Link from "next/link";
import { TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign Up — ArthaAI",
};

export default function SignUpPage() {
  // TODO: Replace with Clerk <SignUp /> component in Phase 2
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-24">
      <div className="mx-auto w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">
              Artha<span className="text-accent-light">AI</span>
            </span>
          </Link>
          <h1 className="mt-6 text-xl font-bold text-foreground">Create your account</h1>
          <p className="mt-1 text-sm text-muted">Start with 3 free AI analyses</p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-light">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-accent/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-light">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-accent/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-light">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-accent/50"
              />
            </div>
            <button className="w-full rounded-lg bg-accent py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]">
              Create Account
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-medium text-accent-light hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-[10px] text-muted">
          This is a placeholder. Clerk authentication will be integrated in Phase 2.
        </p>
      </div>
    </div>
  );
}
