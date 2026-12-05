import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Users } from "lucide-react";
import { requireRole } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AccountOverview } from "@/components/dashboard/account-overview";

export const metadata: Metadata = { title: "Trainer Dashboard | Infinity Fitness" };

export default async function TrainerDashboardPage() {
  // Server-side check: only Trainers can see this page
  const user = await requireRole("TRAINER");

  // The members currently assigned to this trainer (active assignments only)
  const assignments = await prisma.trainerAssignment.findMany({
    where: { isActive: true, trainer: { userId: user.id } },
    orderBy: { assignedDate: "desc" },
    select: {
      id: true,
      member: { select: { id: true, user: { select: { name: true, email: true } } } },
    },
  });

  return (
    <DashboardShell
      userName={user.name ?? ""}
      role={user.role}
      links={[{ label: "Dashboard", href: "/trainer" }]}
      activeHref="/trainer"
      title="Trainer Dashboard"
      description="Signed in successfully."
    >
      <AccountOverview name={user.name ?? ""} email={user.email ?? ""} role={user.role}>
        <Card className="bg-brand-white py-6 shadow-lg">
          <CardHeader className="flex flex-row items-center gap-3 px-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-brand-red text-white">
              <Users className="size-5" />
            </div>
            <CardTitle className="text-lg font-bold">My Members ({assignments.length})</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            {assignments.length === 0 ? (
              <p className="text-sm text-slate-600">
                No members are assigned to you yet. The Admin assigns members to trainers.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {assignments.map(({ id, member }) => (
                  <li key={id}>
                    {/* Opens the member's page, where the trainer manages their workout plans */}
                    <Link
                      href={`/trainer/members/${member.id}`}
                      className="flex items-center justify-between gap-3 py-3 hover:text-brand-red"
                    >
                      <span>
                        <span className="block font-semibold text-slate-900">{member.user.name}</span>
                        <span className="block text-sm break-all text-slate-600">
                          {member.user.email}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center text-sm font-semibold text-brand-red">
                        Workout Plans
                        <ChevronRight className="size-4" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </AccountOverview>
    </DashboardShell>
  );
}
