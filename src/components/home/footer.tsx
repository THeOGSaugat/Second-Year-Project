import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
  { label: "Login", href: "/login" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gym-black text-white">
      {/* Thin red line across the top of the footer */}
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gym-red to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 md:items-center">
        <div className="flex flex-col gap-3">
          <BrandLogo />
          <p className="text-sm text-gym-muted">Train. Track. Achieve.</p>
        </div>

        <div>
          <p className="text-sm font-semibold">Quick Links</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-gym-muted transition-colors hover:text-gym-red-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-gym-muted md:text-right">
          © {currentYear} Infinity Fitness. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
