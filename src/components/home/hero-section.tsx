import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gym-black">
      {/* Text – sits above the photo on large screens */}
      <div className="relative z-10 mx-auto flex max-w-6xl items-center px-4 pt-16 pb-10 sm:px-6 lg:min-h-[600px] lg:py-24 xl:min-h-[640px]">
        <div className="max-w-xl lg:max-w-lg xl:max-w-xl">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-gym-red uppercase">
            <span aria-hidden className="h-px w-8 bg-gym-red" />
            Gym Management System
          </p>

          <h1 className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
            Train Without Limits.
            <span className="block">
              Manage Fitness <span className="text-gym-red">Smarter.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg text-gym-muted">
            A modern gym management system for admins, trainers and members.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-full bg-gym-red px-7 text-base font-semibold text-white hover:bg-gym-red-light"
            >
              <Link href="/login/member">
                Member Login
                <ArrowRight className="size-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-white/40 bg-transparent px-7 text-base font-semibold text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Hero photo: below the text on phones and tablets (as in the mobile wireframe),
          on the right-hand side behind the text on large screens */}
      <div className="relative h-72 sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[70%]">
        <Image
          src="/images/infinity-fitness-hero.png"
          alt="Athlete training with a dumbbell in a dark gym"
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover object-[72%_center]"
        />
        {/* Dark fades so the photo blends into the black page and the text stays readable */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-gym-black via-transparent to-gym-black lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-linear-to-r from-gym-black via-gym-black/40 via-30% to-transparent to-60% lg:block"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 hidden h-24 bg-linear-to-t from-gym-black to-transparent lg:block"
        />
      </div>
    </section>
  );
}
