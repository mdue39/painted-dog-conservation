import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "About the Dogs", href: "/#dogs" },
  { label: "FAQ", href: "/faq" },
  { label: "News", href: "/news" },
  { label: "Publications", href: "/publications" },
  { label: "Donate", href: "/#donate" },
];

const socials = [
  {
    label: "Facebook",
    href: siteConfig.socials.facebook,
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "Instagram",
    href: siteConfig.socials.instagram,
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: "Twitter",
    href: siteConfig.socials.twitter,
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <path d="M22 6l-10 7L2 6" />
      </>
    ),
  },
].filter((social) => social.href);

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Painted Dog Conservation logo"
              width={64}
              height={62}
            />
            <span className="font-serif text-xl leading-tight">
              Painted Dog
              <br />
              Conservation
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-ink/70">
            Saving painted dogs through action and education.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((social) => (
             <a
  key={social.label}
  href={social.href}
  aria-label={social.label}
  target={social.href.startsWith("http") ? "_blank" : undefined}
  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand text-brand transition hover:bg-brand hover:text-white"
>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <nav aria-label="Footer">
          <h3 className="mb-4 font-semibold">Explore</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-ink/70 hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-semibold">Contact us</h3>
          <address className="space-y-2 text-sm not-italic text-ink/70">
            <p>Painted Dog Conservation</p>
            <p>PVO 13/2005, PO Box 72</p>
            <p>Dete, Zimbabwe</p>
            <p>
              <a href="tel:+263772162852" className="hover:text-brand">
                +263 77 216 2852
              </a>
            </p>
            <p>
              <a href="mailto:info@painteddog.org" className="hover:text-brand">
                info@painteddog.org
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-brand/15 py-6 text-center text-xs text-ink/60">
        © 2026 Painted Dog Conservation. All rights reserved.
      </div>
    </footer>
  );
}