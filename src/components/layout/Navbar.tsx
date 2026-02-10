"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, TrendingUp, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLink {
  href: string;
  label: string;
  icon?: LucideIcon;
}

const NAV_LINKS_GUEST: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing" },
];

const NAV_LINKS_AUTH: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/chat", label: "Ask ArthaAI", icon: Sparkles },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // TODO: Replace with Clerk auth state in Phase 2
  const isSignedIn = false;
  const navLinks = isSignedIn ? NAV_LINKS_AUTH : NAV_LINKS_GUEST;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" style={{ paddingLeft: "3rem" }}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Artha<span className="text-accent-light">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex" style={{ marginLeft: "4rem", paddingLeft: "1rem" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-light transition-colors hover:text-foreground hover:bg-surface-light"
            >
              {link.icon && <link.icon className="h-3.5 w-3.5" />}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 md:flex">
          {isSignedIn ? (
            <>
              <div className="flex items-center gap-1.5 rounded-lg bg-surface-light px-3 py-1.5 text-xs font-medium text-muted-light">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                3 left
              </div>
              <button className="rounded-lg px-3 py-2 text-sm font-medium text-muted-light transition-colors hover:text-foreground">
                Profile
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-light transition-colors hover:text-foreground"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-[0_0_20px_var(--color-accent-glow)]"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-light transition-colors hover:bg-surface-light hover:text-foreground md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-80" : "max-h-0 border-t-0"
        )}
      >
        <div className="space-y-1 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-light transition-colors hover:bg-surface-light hover:text-foreground"
            >
              {link.icon && <link.icon className="h-4 w-4" />}
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-border/50 pt-3">
            {isSignedIn ? (
              <button className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted-light transition-colors hover:bg-surface-light hover:text-foreground">
                Profile
              </button>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-light transition-colors hover:bg-surface-light hover:text-foreground"
                >
                  Log in
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-accent px-3 py-2.5 text-center text-sm font-semibold text-white transition-all hover:bg-accent-light"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
