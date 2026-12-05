import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { LogoutButton } from "@/components/dashboard/logout-button";
import type { Role } from "@/generated/prisma/client";

type NavLink = { label: string; href: string };

type DashboardShellProps = {
  userName: string;
  role: Role;
  links: NavLink[];
  activeHref: string; // the link to highlight (the current page)
  title: string;
  description?: string;
  children: React.ReactNode;
};

// The frame shared by all dashboard pages: top bar + page title + page content.
// It uses the same dark look as the homepage navbar.
export function DashboardShell({
  userName,
  role,
  links,
  activeHref,
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    // scheme-dark makes the browser draw dropdowns and date pickers in dark colours too
    <div className="flex min-h-screen flex-col bg-gym-black text-white scheme-dark">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-gym-black/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-9 gap-y-3">
            <BrandLogo />
            <nav className="flex gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium underline-offset-8 transition-colors hover:text-gym-red-light ${
                    link.href === activeHref
                      ? "text-white underline decoration-gym-red decoration-2"
                      : "text-white/85"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-white/85 sm:inline">{userName}</span>
            <span className="rounded-full bg-gym-red px-3 py-1 text-xs font-bold text-white">
              {role}
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        {/* Short red line above the title, like the homepage section headings */}
        <span aria-hidden className="block h-1 w-12 rounded-full bg-gym-red" />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {description && <p className="mt-2 text-lg text-gym-muted">{description}</p>}
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}
