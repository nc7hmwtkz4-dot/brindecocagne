"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/la-maison", label: "La Maison" },
    { href: "/chambres", label: "Les Chambres" },
    { href: "/region", label: "La Région" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-12 h-12 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-foreground"
            >
              <path
                d="M20 70 Q 20 50, 35 40 L 40 20 L 50 10 L 60 20 L 65 40 Q 80 50, 80 70"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <rect x="40" y="40" width="20" height="30" stroke="currentColor" strokeWidth="2" fill="none" />
              <line x1="15" y1="45" x2="20" y2="35" stroke="currentColor" strokeWidth="1.5" />
              <line x1="85" y1="45" x2="80" y2="35" stroke="currentColor" strokeWidth="1.5" />
              <path d="M 10 70 Q 50 65, 90 70" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M 15 75 Q 50 70, 85 75" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-wide uppercase">
              Brin de Cocagne
            </span>
            <span className="text-xs text-muted-foreground tracking-widest">
              Chambres d'hôtes de charme
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button variant="default" size="sm" asChild>
            <Link href="/contact">Réserver / Demander un séjour</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="default" size="sm" asChild className="w-full">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Réserver / Demander un séjour
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}