import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { findOwnedPlan } from "@/lib/trainer-helpers";
import { formatPlanDate } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AddWorkoutDayForm } from "@/components/trainer/add-workout-day-form";
import { WorkoutDayCard } from "@/components/trainer/workout-day-card";
import { CARD_STYLE } from "@/components/dashboard/styles";

export const metadata: Metadata = { title: "Workout Plan | Infinity Fitness" };

// /trainer/members/[id]/plans/[planId]
// [id] = the member's MemberProfile id, [planId] = the WorkoutPlan id
type TrainerPlanPageProps = {
  params: Promise<{ id: string; planId: string }>;
};

export default async function TrainerPlanPage({ params }: TrainerPlanPageProps) {
  // Server-side check: only Trainers can see this page
  const user = await requireRole("TRAINER");
  const { id: memberId, planId } = await params;

  // The trainer must own the plan (and still be assigned to its member),
  // and the plan must belong to the member in the URL – otherwise "404 not found"
  const plan = await findOwnedPlan(user.id, planId);
  if (!plan || plan.memberId !== memberId) {
    notFound();
  }

  // The plan's days (Day 1, Day 2, ...) with their exercises
  const days = await prisma.workoutDay.findMany({
    where: { workoutPlanId: plan.id },
    orderBy: { dayNumber: "asc" },
    select: {
      id: true,
      dayNumber: true,
      focus: true,
      // cuid ids start with a timestamp, so ordering by id lists exercises in the order they were added
      exercises: {
        orderBy: { id: "asc" },
        select: { id: true, name: true, sets: true, reps: true, notes: true },
      },
    },
  });

  return (
    <DashboardShell
      userName={user.name ?? ""}
      role={user.role}
      links={[{ label: "Dashboard", href: "/trainer" }]}
      activeHref="/trainer"
      title={plan.title}
      description={plan.goal ? `Goal: ${plan.goal}` : "No goal set"}
    >
      <Link
        href={`/trainer/members/${memberId}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gym-red-light"
      >
        <ArrowLeft className="size-4 text-gym-red" />
        Back to {plan.member.user.name}
      </Link>
      <p className="mt-2 mb-6 text-sm text-gym-muted">
        For {plan.member.user.name} · {formatPlanDate(plan.startDate)}
        {plan.endDate ? ` – ${formatPlanDate(plan.endDate)}` : " – no end date"}
      </p>

      {/* grid-cols-1 lets the column shrink to the phone's width, so wide tables scroll inside their card */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_1fr]">
        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">Add Day</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <AddWorkoutDayForm planId={plan.id} />
          </CardContent>
        </Card>

        <div className="space-y-6">
          {days.length === 0 ? (
            <Card className={CARD_STYLE}>
              <CardContent className="px-6">
                <p className="text-sm text-gym-muted">
                  No days yet. Add Day 1 using the form to start building this plan.
                </p>
              </CardContent>
            </Card>
          ) : (
            days.map((day) => <WorkoutDayCard key={day.id} day={day} />)
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
