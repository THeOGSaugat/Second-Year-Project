import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, InfinityIcon } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Login | Infinity Fitness",
};

// One login page for Admins, Trainers and Members.
// (Logged-in users are redirected away from this page by src/proxy.ts.)
export default function LoginPage() {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-gym-black text-white">
      {/* Gym photo as a dimmed background, plus a dark-to-red overlay */}
      <Image
        src="/images/infinity-fitness-hero.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center] opacity-30"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-br from-gym-black via-gym-black/85 to-gym-red/25"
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

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-white/12 bg-gym-card/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="text-center">
            <InfinityIcon aria-hidden className="mx-auto size-16 text-gym-red" strokeWidth={2.5} />
            <h1 className="mt-3 text-2xl font-extrabold">Sign in to Infinity Fitness</h1>
            <p className="mt-2 text-sm text-gym-muted">
              Use the account provided by your gym Admin.
            </p>
          </div>

          <div className="mt-8">
            <LoginForm />
          </div>

          {/* No sign-up link: accounts are created only by the Admin */}
          <p className="mt-6 border-t border-white/12 pt-6 text-center text-sm text-gym-muted">
            No account? Please contact the gym reception.
          </p>
        </div>
      </main>
    </div>
  );
}
