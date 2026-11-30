import { Dumbbell, UserCog, Users } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";

// The three user roles of the system.
const ROLES = [
  { title: "Admin", description: "Manage your gym with powerful tools.", icon: UserCog },
  { title: "Trainer", description: "Assign workouts and track member progress.", icon: Dumbbell },
  { title: "Member", description: "View workouts, attendance and progress.", icon: Users },
];

export function AboutSection() {
  return (
    // scroll-mt-16 stops the sticky navbar from covering the heading after clicking "About"
    <section id="about" className="scroll-mt-16 bg-gym-black py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="About Infinity Fitness"
          description="Your complete gym management solution."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ROLES.map((role) => (
            <div
              key={role.title}
              className="group rounded-2xl border border-white/12 bg-gym-card p-8 text-center transition duration-300 hover:-translate-y-1 hover:border-gym-red/50"
            >
              <role.icon
                aria-hidden
                className="mx-auto size-11 text-gym-red transition-colors group-hover:text-gym-red-light"
                strokeWidth={1.75}
              />
              <h3 className="mt-5 text-xl font-bold text-white">{role.title}</h3>
              <p className="mt-2 text-gym-muted">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
