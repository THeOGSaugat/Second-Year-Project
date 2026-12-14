import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Dumbbell, ShieldCheck, UserRound } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LoginForm } from "@/components/auth/login-form";
import { PORTALS, findPortal } from "@/lib/portals";

// The icon shown above each portal's title
const PORTAL_ICONS = {
  member: UserRound,
  trainer: Dumbbell,
  admin: ShieldCheck,
};

// /login/member, /login/trainer, /login/admin
type LoginPortalPageProps = {
  params: Promise<{ portal: string }>;
};

// Only these three portal pages exist; any other /login/... address shows "404 not found"
export const dynamicParams = false;
export function generateStaticParams() {
  return PORTALS.map((portal) => ({ portal: portal.slug }));
}

export async function generateMetadata({ params }: LoginPortalPageProps): Promise<Metadata> {
  const portal = findPortal((await params).portal);
  return { title: `${portal?.label ?? ""} Login | Infinity Fitness` };
}

// One login page per role. (Logged-in users are redirected away by src/proxy.ts.)
export default async function LoginPortalPage({ params }: LoginPortalPageProps) {
  const portal = findPortal((await params).portal);
  if (!portal) {
    notFound();
  }
  const Icon = PORTAL_ICONS[portal.slug];

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-gym-black text-white">
      {/* Gym photo as a dimmed background, plus a dark-to-red overlay */}
      <Image
        src="/images/infinity-fitness-hero.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center] opacity-20"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-br from-gym-black via-gym-black/90 to-gym-red/20"
      />

      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo />
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gym-red-light"
        >
          <ArrowLeft aria-hidden className="size-4 text-gym-red" />
          Back to Home
        </Link>
      </header>

      <main className="flex flex-1 justify-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-md">
          {/* Portal icon, title and description */}
          <div className="text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gym-red text-white">
              <Icon aria-hidden className="size-8" />
            </div>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight">{portal.title}</h1>
            <p className="mt-2 text-gym-muted">{portal.description}</p>
          </div>

          {/* Portal tabs: each tab is a link to another portal's page */}
          <nav
            aria-label="Choose a login portal"
            className="mt-8 grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-gym-card p-1"
          >
            {PORTALS.map((item) => {
              const isCurrent = item.slug === portal.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/login/${item.slug}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`rounded-xl py-2.5 text-center text-sm font-semibold transition-colors ${
                    isCurrent
                      ? "bg-gym-black text-white shadow-md ring-1 ring-white/10"
                      : "text-gym-muted hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* The login form. The key gives each portal a fresh form (no old error message). */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-gym-card/90 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <LoginForm key={portal.slug} portal={portal.slug} />
          </div>

          {/* No sign-up link: accounts are created only by the Admin */}
          <p className="mt-6 text-center text-sm text-gym-muted">
            You will be taken to your {portal.label} dashboard. No account or forgot your
            password? Please contact the gym reception.
          </p>
        </div>
      </main>
    </div>
  );
}
