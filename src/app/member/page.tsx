import type { Metadata } from "next";
import { Dumbbell } from "lucide-react";
import { requireRole } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { formatPlanDate } from "@/lib/dates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AccountOverview } from "@/components/dashboard/account-overview";
import { ExerciseTable } from "@/components/dashboard/exercise-table";
import { CARD_STYLE, ICON_BOX_STYLE } from "@/components/dashboard/styles";

export const metadata: Metadata = { title: "Member Dashboard | Infinity Fitness" };

export default async function MemberDashboardPage() {
  // Server-side check: only Members can see this page
  const user = await requireRole("MEMBER");

  // 1. The logged-in member's profile
  const memberProfile = await prisma.memberProfile.findUnique({
    where: { userId: user.id },
    select: { id: true },
  });

  // 2. Their latest workout plan (the one with the newest start date).
  //    If two plans start on the same day, the newer one wins
  //    (cuid ids start with a timestamp, so a bigger id = created later).
  const plan = memberProfile
    ? await prisma.workoutPlan.findFirst({
        where: { memberId: memberProfile.id },
        orderBy: [{ startDate: "desc" }, { id: "desc" }],
        select: {
          title: true,
          goal: true,
          startDate: true,
          endDate: true,
          trainer: { select: { user: { select: { name: true } } } }, // who made the plan
          days: {
            orderBy: { dayNumber: "asc" },
            select: {
              id: true,
              dayNumber: true,
              focus: true,
              exercises: {
                orderBy: { id: "asc" }, // in the order the trainer added them
                select: { id: true, name: true, sets: true, reps: true, notes: true },
              },
            },
          },
        },
      })
    : null;

  return (
    <DashboardShell
      userName={user.name ?? ""}
      role={user.role}
      links={[{ label: "Dashboard", href: "/member" }]}
      activeHref="/member"
      title="Member Dashboard"
      description="Signed in successfully."
    >
      <AccountOverview name={user.name ?? ""} email={user.email ?? ""} role={user.role} />

      {/* My Workout Plan */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">My Workout Plan</h2>

        {!plan ? (
          <Card className={`${CARD_STYLE} mt-4`}>
            <CardContent className="px-6">
              <p className="text-gym-muted">
                No workout plan assigned yet. Your trainer will create one for you.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="mt-4 space-y-6">
            {/* Plan summary: title, goal, dates and trainer */}
            <Card className={CARD_STYLE}>
              <CardHeader className="flex flex-row items-center gap-3 px-6">
                <div className={ICON_BOX_STYLE}>
                  <Dumbbell className="size-5" />
                </div>
                <CardTitle className="text-xl font-bold">{plan.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-6">
                <dl className="grid grid-cols-[110px_1fr] gap-y-3 text-sm">
                  <dt className="font-semibold text-gym-muted">Assigned by</dt>
                  <dd className="text-white">{plan.trainer.user.name}</dd>
                  <dt className="font-semibold text-gym-muted">Goal</dt>
                  <dd className="text-white">{plan.goal ?? "No goal set"}</dd>
                  <dt className="font-semibold text-gym-muted">Dates</dt>
                  <dd className="text-white">
                    {formatPlanDate(plan.startDate)}
                    {plan.endDate ? ` – ${formatPlanDate(plan.endDate)}` : " – no end date"}
                  </dd>
                </dl>
              </CardContent>
            </Card>

            {/* One card per day, with its exercises */}
            {plan.days.length === 0 ? (
              <Card className={CARD_STYLE}>
                <CardContent className="px-6">
                  <p className="text-gym-muted">Your trainer has not added any days yet.</p>
                </CardContent>
              </Card>
            ) : (
              plan.days.map((day) => (
                <Card key={day.id} className={CARD_STYLE}>
                  <CardHeader className="px-6">
                    <CardTitle className="text-lg font-bold">
                      Day {day.dayNumber}
                      {day.focus && (
                        <span className="font-medium text-gym-muted"> – {day.focus}</span>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-6">
                    <ExerciseTable exercises={day.exercises} />
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </section>
    </DashboardShell>
  );
}
