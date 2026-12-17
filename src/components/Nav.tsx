"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "#phases", label: "How it works" },
  { href: "#cases", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
];

const HEADER_BUTTON_CLASS =
  "btn-primary inline-flex items-center justify-center whitespace-nowrap text-[15px] font-semibold px-[22px] py-3 rounded-[10px]";

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  // In-page anchors (e.g. "#phases") need to resolve against the homepage
  // from any route, not just when already on "/" — prefixing with "/"
  // makes next/link navigate to the homepage and then scroll to the
  // section, instead of a bare "#phases" anchor doing nothing on other pages.
  const resolvedHref = href.startsWith("#") ? `/${href}` : href;

  return (
    <Link href={resolvedHref} onClick={onClick} className="whitespace-nowrap text-sec hover:text-ink transition">
      {label}
    </Link>
  );
}

function Logo() {
  return (
    <Link href="/" aria-label="Pulselogica home" className="flex items-center min-h-[44px]">
      <Image
        src="/assets/logo.png"
        alt=""
        width={120}
        height={32}
        priority
        className="theme-dark-only h-8 w-auto"
      />
      <Image
        src="/assets/logo-light.png"
        alt=""
        width={120}
        height={32}
        priority
        className="theme-light-only h-8 w-auto"
      />
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {open ? (
        <>
          <path d="M18 6 6 18" />
          <path d="M6 6l12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-navbg border-b border-line">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-20 py-3 md:py-5 flex items-center justify-between gap-4">
        <Logo />
        <div className="hidden md:flex gap-5 lg:gap-8 text-sm">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3 lg:gap-5">
          <ThemeToggle />
          <a href={BOOK_STRATEGY_SESSION_URL} className={`hidden md:inline-flex ${HEADER_BUTTON_CLASS}`}>
            Take the Pulse Check
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden h-11 w-11 -mr-2 flex items-center justify-center text-ink"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line px-4 py-4 flex flex-col gap-4 text-sm">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} onClick={close} />
          ))}
          <a href={BOOK_STRATEGY_SESSION_URL} onClick={close} className={HEADER_BUTTON_CLASS}>
            Take the Pulse Check
          </a>
        </div>
      )}
    </nav>
  );
}
