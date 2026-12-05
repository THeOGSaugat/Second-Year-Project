// Only the fields the list needs
type PlanRow = {
  id: string;
  title: string;
  goal: string | null;
  startDate: Date;
  endDate: Date | null;
  dayCount: number;
};

// Plan dates are calendar dates (no time), stored as midnight UTC, so show them in UTC
function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function WorkoutPlanList({ plans }: { plans: PlanRow[] }) {
  if (plans.length === 0) {
    return <p className="text-sm text-slate-600">No workout plans yet for this member.</p>;
  }

  return (
    <ul className="space-y-3">
      {plans.map((plan) => (
        <li key={plan.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="font-bold text-slate-900">{plan.title}</p>
          {plan.goal && <p className="mt-1 text-sm text-slate-600">Goal: {plan.goal}</p>}
          <p className="mt-2 text-sm text-slate-600">
            {formatDate(plan.startDate)}
            {plan.endDate ? ` – ${formatDate(plan.endDate)}` : " – no end date"}
            {" · "}
            {plan.dayCount} {plan.dayCount === 1 ? "day" : "days"}
          </p>
        </li>
      ))}
    </ul>
  );
}
