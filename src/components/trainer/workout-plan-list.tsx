import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatPlanDate } from "@/lib/dates";

// Only the fields the list needs
type PlanRow = {
  id: string;
  title: string;
  goal: string | null;
  startDate: Date;
  endDate: Date | null;
  dayCount: number;
};

type WorkoutPlanListProps = {
  memberId: string; // used to build each plan's "Manage Plan" link
  plans: PlanRow[];
};

export function WorkoutPlanList({ memberId, plans }: WorkoutPlanListProps) {
  if (plans.length === 0) {
    return <p className="text-sm text-gym-muted">No workout plans yet for this member.</p>;
  }

  return (
    <ul className="space-y-3">
      {plans.map((plan) => (
        <li key={plan.id} className="rounded-xl border border-white/10 bg-gym-charcoal p-4 transition-colors hover:border-gym-red/50">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="font-bold text-white">{plan.title}</p>
            {/* Opens the plan page, where days and exercises are added */}
            <Link
              href={`/trainer/members/${memberId}/plans/${plan.id}`}
              className="flex items-center text-sm font-semibold text-gym-red hover:text-gym-red-light"
            >
              Manage Plan
              <ChevronRight className="size-4" />
            </Link>
          </div>
          {plan.goal && <p className="mt-1 text-sm text-gym-muted">Goal: {plan.goal}</p>}
          <p className="mt-2 text-sm text-gym-muted">
            {formatPlanDate(plan.startDate)}
            {plan.endDate ? ` – ${formatPlanDate(plan.endDate)}` : " – no end date"}
            {" · "}
            {plan.dayCount} {plan.dayCount === 1 ? "day" : "days"}
          </p>
        </li>
      ))}
    </ul>
  );
}
