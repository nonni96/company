"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  const navLinks = [
    { href: "#services", label: t("services") },
    { href: "#work", label: t("work") },
    { href: "#pricing", label: t("pricing") },
  ];

  const otherLocale = locale === "is" ? "en" : "is";
  const otherLocaleLabel = locale === "is" ? "EN" : "IS";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm transition-all",
        scrolled && "border-b border-border"
      )}
      style={{ borderWidth: scrolled ? "0.5px" : 0 }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href={locale === "is" ? "/" : "/en"}>
          <Image src="/images/logo.svg" alt="innon" width={80} height={24} priority />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={scrollTo}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link href="/" locale={otherLocale} className="text-sm text-muted hover:text-foreground transition-colors">
            {otherLocaleLabel}
          </Link>
          <a
            href="#contact"
            onClick={scrollTo}
            className="bg-accent text-accent-foreground px-4 py-1.5 text-sm font-medium rounded-none transition-opacity hover:opacity-80"
          >
            {t("contact")}
          </a>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M4 4l12 12M16 4L4 16" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-border md:hidden" style={{ borderWidth: "0.5px" }}>
          <nav className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted"
                onClick={scrollTo}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/"
              locale={otherLocale}
              className="text-sm text-muted"
              onClick={() => setMenuOpen(false)}
            >
              {otherLocaleLabel}
            </Link>
            <a
              href="#contact"
              className="bg-accent text-accent-foreground px-4 py-1.5 text-sm font-medium w-fit rounded-none"
              onClick={scrollTo}
            >
              {t("contact")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
