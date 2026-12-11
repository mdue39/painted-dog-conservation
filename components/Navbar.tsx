"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "About the Dogs", href: "/#dogs" },
  { label: "FAQ", href: "/faq" },
  { label: "News", href: "/news" },
  { label: "Publications", href: "/publications" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3" aria-label="Painted Dog Conservation home">
          <Image
            src="/images/logo.png"
            alt="Painted Dog Conservation logo"
            width={56}
            height={54}
            priority
          />
          <span className="hidden font-serif text-lg leading-tight sm:block">
            Painted Dog
            <br />
            Conservation
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
               className={`rounded-full px-4 py-2 text-sm font-medium transition ${
  pathname === link.href
    ? "bg-brand text-white"
    : "text-ink hover:text-brand"
}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/login" className="px-2 text-sm font-medium hover:text-brand">
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full border border-brand px-5 py-2 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
          >
            Sign up
          </Link>
          <Link
            href="#donate"
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Donate
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-md p-2 text-ink xl:hidden"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div className="border-t border-brand/10 bg-white px-6 pb-6 xl:hidden">
          <ul className="flex flex-col py-3">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <Link href="/login" onClick={() => setOpen(false)} className="rounded-full border border-ink/20 py-3 text-center text-sm font-medium">
              Log in
            </Link>
            <Link href="/signup" onClick={() => setOpen(false)} className="rounded-full border border-brand py-3 text-center text-sm font-medium text-brand">
              Sign up
            </Link>
            <Link href="#donate" onClick={() => setOpen(false)} className="rounded-full bg-brand py-3 text-center text-sm font-semibold text-white">
              Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}