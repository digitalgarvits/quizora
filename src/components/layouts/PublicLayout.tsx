"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { QUIZORA_BRAND } from "@/config/brand";
import { PUBLIC_NAV_ITEMS } from "@/config/navigation";

export interface PublicLayoutProps {
  children: React.ReactNode;
  headerActions?: React.ReactNode;
  showFooter?: boolean;
}

export function PublicLayout({
  children,
  headerActions,
  showFooter = true,
}: PublicLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Minimal Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/85 backdrop-blur-md">
        <Container size="xl" className="h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <QuizoraLogo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--muted-foreground)]">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[var(--foreground)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            {headerActions ?? (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-4 space-y-3">
            <nav className="flex flex-col gap-1">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-2 border-t border-[var(--border)] flex gap-2">
              <Link href="/login" className="flex-1">
                <Button variant="outline" size="sm" fullWidth>
                  Sign In
                </Button>
              </Link>
              <Link href="/login" className="flex-1">
                <Button variant="primary" size="sm" fullWidth>
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Minimal SaaS Footer */}
      {showFooter && (
        <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12">
          <Container size="xl">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-3">
                <QuizoraLogo size="md" showTagline />
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed max-w-xs">
                  {QUIZORA_BRAND.description}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)] mb-3">
                  Product
                </h4>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li>
                    <Link href="/#features" className="hover:text-[var(--foreground)]">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link href="/#pricing" className="hover:text-[var(--foreground)]">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="/#portals" className="hover:text-[var(--foreground)]">
                      Multi-Tenant Portals
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)] mb-3">
                  Portals
                </h4>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li>Student Workspace</li>
                  <li>Institute CMS</li>
                  <li>Super Admin Control Plane</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)] mb-3">
                  Contact
                </h4>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li>{QUIZORA_BRAND.supportEmail}</li>
                  <li>{QUIZORA_BRAND.website}</li>
                </ul>
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
              <p>{QUIZORA_BRAND.copyright}</p>
              <p>{QUIZORA_BRAND.tagline}</p>
            </div>
          </Container>
        </footer>
      )}
    </div>
  );
}
