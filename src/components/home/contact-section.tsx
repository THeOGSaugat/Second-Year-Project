import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/home/section-heading";

// PLACEHOLDERS: replace these values with the gym's real details when they are available.
const CONTACT_DETAILS = [
  { label: "Address", value: "[Gym Address]", icon: MapPin },
  { label: "Phone", value: "[Phone Number]", icon: Phone },
  { label: "Email", value: "[Email Address]", icon: Mail },
  { label: "Opening Hours", value: "[Opening Hours]", icon: Clock },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-gym-black py-20 lg:py-24">
      {/* Soft red glow at the bottom of the section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(241,45,36,0.22),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Contact Us"
          description="Visit the gym reception to become a member."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CONTACT_DETAILS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-2xl border border-white/12 bg-gym-card p-5 transition-colors duration-300 hover:border-gym-red/50"
            >
              <item.icon aria-hidden className="size-7 shrink-0 text-gym-red" />
              <div>
                <p className="font-semibold text-white">{item.label}</p>
                <p className="text-sm text-gym-muted">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* There is no public sign-up: accounts are created by the Admin */}
        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="text-gym-muted">
            Accounts are created by the gym Admin. There is no online sign-up.
          </p>
          <Button
            asChild
            className="h-12 w-full rounded-full bg-gym-red px-7 text-base font-semibold text-white hover:bg-gym-red-light sm:w-auto"
          >
            <Link href="/login/member">
              Member Login
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
