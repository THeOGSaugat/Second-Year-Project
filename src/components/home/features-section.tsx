import {
  Bell,
  CalendarCheck,
  ChartColumnIncreasing,
  CreditCard,
  Crown,
  Dumbbell,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";

// The system modules from the project proposal / ERD.
const FEATURES = [
  {
    title: "Membership Plans",
    description: "Clear plans with set durations and prices, managed by the Admin.",
    icon: Crown,
  },
  {
    title: "Payment Records",
    description: "Every membership payment is recorded and easy to review.",
    icon: CreditCard,
  },
  {
    title: "Trainer Assignment",
    description: "Members are assigned to trainers for personal guidance.",
    icon: UserPlus,
  },
  {
    title: "Attendance Tracking",
    description: "Check-in and check-out times are recorded for each visit.",
    icon: CalendarCheck,
  },
  {
    title: "Workout Plans",
    description: "Trainers build day-by-day plans with exercises, sets and reps.",
    icon: Dumbbell,
  },
  {
    title: "Progress Tracking",
    description: "Weight and body measurements are tracked over time.",
    icon: ChartColumnIncreasing,
  },
  {
    title: "Notifications",
    description: "Important updates reach members and staff in one place.",
    icon: Bell,
  },
  {
    title: "Secure Role-Based Login",
    description: "Admins, Trainers and Members each see only what they need.",
    icon: ShieldCheck,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-16 bg-gym-charcoal py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Features Overview" />

        {/* 2 columns on phones (icon + title), 2 on tablets, 4 on large screens */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/12 bg-gym-card p-4 transition duration-300 hover:-translate-y-1 hover:border-gym-red/50 sm:p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gym-red/10 text-gym-red transition-colors group-hover:text-gym-red-light">
                  <feature.icon aria-hidden className="size-6" />
                </div>
                <h3 className="text-sm leading-snug font-semibold text-white sm:text-base">
                  {feature.title}
                </h3>
              </div>
              {/* The short description is shown from tablet size upwards */}
              <p className="mt-4 hidden text-sm text-gym-muted sm:block">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
