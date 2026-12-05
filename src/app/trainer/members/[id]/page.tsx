import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { findActiveAssignment } from "@/lib/trainer-helpers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { CreateWorkoutPlanForm } from "@/components/trainer/create-workout-plan-form";
import { WorkoutPlanList } from "@/components/trainer/workout-plan-list";
import { RecordProgressForm } from "@/components/trainer/record-progress-form";
import { ProgressTable } from "@/components/dashboard/progress-table";
import { CARD_STYLE } from "@/components/dashboard/styles";

export const metadata: Metadata = { title: "Member Details | Infinity Fitness" };

// [id] in the folder name = the member's MemberProfile id, e.g. /trainer/members/abc123
type TrainerMemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TrainerMemberPage({ params }: TrainerMemberPageProps) {
  // Server-side check: only Trainers can see this page
  const user = await requireRole("TRAINER");
  const { id: memberId } = await params;

  // The member must be actively assigned to THIS trainer – otherwise show "404 not found"
  // (so a trainer cannot open another trainer's member by changing the URL)
  const assignment = await findActiveAssignment(user.id, memberId);
  if (!assignment) {
    notFound();
  }
  const member = assignment.member;

  // The plans this trainer has made for this member, newest first
  const plans = await prisma.workoutPlan.findMany({
    where: { memberId, trainerId: assignment.trainerId },
    orderBy: { startDate: "desc" },
    select: {
      id: true,
      title: true,
      goal: true,
      startDate: true,
      endDate: true,
      _count: { select: { days: true } }, // how many days the plan has (added in Step 2)
    },
  });

  // The member's progress records, newest first
  const progressRecords = await prisma.progressRecord.findMany({
    where: { memberId },
    orderBy: { recordDate: "desc" },
    select: { id: true, recordDate: true, weightKg: true, heightCm: true, notes: true },
  });

  return (
    <DashboardShell
      userName={user.name ?? ""}
      role={user.role}
      links={[{ label: "Dashboard", href: "/trainer" }]}
      activeHref="/trainer"
      title={member.user.name}
      description={member.user.email}
    >
      <Link
        href="/trainer"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gym-red-light"
      >
        <ArrowLeft className="size-4 text-gym-red" />
        Back to my members
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">Create Workout Plan</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <CreateWorkoutPlanForm memberId={member.id} />
          </CardContent>
        </Card>

        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">Workout Plans ({plans.length})</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <WorkoutPlanList
              memberId={member.id}
              plans={plans.map((plan) => ({
                id: plan.id,
                title: plan.title,
                goal: plan.goal,
                startDate: plan.startDate,
                endDate: plan.endDate,
                dayCount: plan._count.days,
              }))}
            />
          </CardContent>
        </Card>
      </div>

      {/* Record Progress: form on the left, past records on the right */}
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-white">Record Progress</h2>
      <div className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-[400px_1fr]">
        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">New Measurement</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <RecordProgressForm memberId={member.id} />
          </CardContent>
        </Card>

        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">
              Progress History ({progressRecords.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            {/* Decimal values from the database are turned into plain numbers for display */}
            <ProgressTable
              records={progressRecords.map((record) => ({
                ...record,
                weightKg: Number(record.weightKg),
                heightCm: record.heightCm === null ? null : Number(record.heightCm),
              }))}
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
