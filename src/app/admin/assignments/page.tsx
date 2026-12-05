import type { Metadata } from "next";
import { requireRole } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ADMIN_LINKS } from "@/components/admin/admin-links";
import { AssignTrainerForm } from "@/components/admin/assign-trainer-form";
import { AssignmentsTable } from "@/components/admin/assignments-table";
import { CARD_STYLE } from "@/components/dashboard/styles";

export const metadata: Metadata = { title: "Assign Trainers | Infinity Fitness" };

export default async function AdminAssignmentsPage() {
  // Server-side check: only Admins can see this page
  const admin = await requireRole("ADMIN");

  // Trainers and members whose accounts are ACTIVE (for the two dropdowns)
  const trainers = await prisma.trainerProfile.findMany({
    where: { user: { status: "ACTIVE" } },
    select: { id: true, user: { select: { name: true, email: true } } },
    orderBy: { user: { name: "asc" } },
  });
  const members = await prisma.memberProfile.findMany({
    where: { user: { status: "ACTIVE" } },
    select: { id: true, user: { select: { name: true, email: true } } },
    orderBy: { user: { name: "asc" } },
  });

  // Existing assignments, newest first, with the trainer's and member's names
  const assignments = await prisma.trainerAssignment.findMany({
    orderBy: { assignedDate: "desc" },
    select: {
      id: true,
      assignedDate: true,
      isActive: true,
      trainer: { select: { user: { select: { name: true } } } },
      member: { select: { user: { select: { name: true } } } },
    },
  });

  return (
    <DashboardShell
      userName={admin.name ?? ""}
      role={admin.role}
      links={ADMIN_LINKS}
      activeHref="/admin/assignments"
      title="Assign Trainers"
      description="Assign a trainer to a member for personal guidance."
    >
      <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">New Assignment</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            {/* The name and email are shown so two people with the same name can be told apart */}
            <AssignTrainerForm
              trainers={trainers.map((t) => ({ id: t.id, label: `${t.user.name} (${t.user.email})` }))}
              members={members.map((m) => ({ id: m.id, label: `${m.user.name} (${m.user.email})` }))}
            />
          </CardContent>
        </Card>

        <Card className={CARD_STYLE}>
          <CardHeader className="px-6">
            <CardTitle className="text-lg font-bold">
              Current Assignments ({assignments.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <AssignmentsTable
              assignments={assignments.map((a) => ({
                id: a.id,
                trainerName: a.trainer.user.name,
                memberName: a.member.user.name,
                assignedDate: a.assignedDate,
                isActive: a.isActive,
              }))}
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
