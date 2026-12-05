import type { Metadata } from "next";
import Link from "next/link";
import { UsersRound } from "lucide-react";
import { requireRole } from "@/lib/auth-helpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AccountOverview } from "@/components/dashboard/account-overview";
import { ADMIN_LINKS } from "@/components/admin/admin-links";
import { BUTTON_STYLE, CARD_STYLE, ICON_BOX_STYLE } from "@/components/dashboard/styles";

export const metadata: Metadata = { title: "Admin Dashboard | Infinity Fitness" };

export default async function AdminDashboardPage() {
  // Server-side check: only Admins can see this page
  const user = await requireRole("ADMIN");

  return (
    <DashboardShell
      userName={user.name ?? ""}
      role={user.role}
      links={ADMIN_LINKS}
      activeHref="/admin"
      title="Admin Dashboard"
      description="Signed in successfully."
    >
      <AccountOverview name={user.name ?? ""} email={user.email ?? ""} role={user.role}>
        <Card className={CARD_STYLE}>
          <CardHeader className="flex flex-row items-center gap-3 px-6">
            <div className={ICON_BOX_STYLE}>
              <UsersRound className="size-5" />
            </div>
            <CardTitle className="text-lg font-bold">User Accounts</CardTitle>
          </CardHeader>
          <CardContent className="px-6">
            <p className="text-sm text-gym-muted">
              Create Trainer and Member accounts. There is no public registration.
            </p>
            <Button asChild className={`${BUTTON_STYLE} mt-4 px-5`}>
              <Link href="/admin/users">Manage User Accounts</Link>
            </Button>
          </CardContent>
        </Card>
      </AccountOverview>
    </DashboardShell>
  );
}
