"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type AttendanceState = {
  error?: string;
  success?: string;
};

// Finds the MemberProfile of the logged-in user, or null if they are not a Member
async function getLoggedInMemberProfile() {
  const session = await auth();
  if (session?.user?.role !== "MEMBER") return null;

  return prisma.memberProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });
}

// The member's latest visit that has no check-out time yet (null = not checked in)
async function findOpenVisit(memberId: string) {
  return prisma.attendance.findFirst({
    where: { memberId, checkOutTime: null },
    orderBy: { checkInTime: "desc" },
  });
}

// Called by the "Check In" button on the Member dashboard
export async function checkIn(): Promise<AttendanceState> {
  // 1. Authorization: only a logged-in Member
  const member = await getLoggedInMemberProfile();
  if (!member) {
    return { error: "Only members can check in." };
  }

  // 2. Do not allow a second check-in before checking out
  if (await findOpenVisit(member.id)) {
    return { error: "You are already checked in." };
  }

  // 3. Save the visit. checkInTime is set to "now" by the database default.
  await prisma.attendance.create({ data: { memberId: member.id } });

  // 4. Refresh the dashboard so the button and the table update
  revalidatePath("/member");
  return { success: "Checked in. Have a good workout!" };
}

// Called by the "Check Out" button on the Member dashboard
export async function checkOut(): Promise<AttendanceState> {
  // 1. Authorization: only a logged-in Member
  const member = await getLoggedInMemberProfile();
  if (!member) {
    return { error: "Only members can check out." };
  }

  // 2. Find the latest visit that is still open
  const openVisit = await findOpenVisit(member.id);
  if (!openVisit) {
    return { error: "You are not checked in." };
  }

  // 3. Close it with the current time
  await prisma.attendance.update({
    where: { id: openVisit.id },
    data: { checkOutTime: new Date() },
  });

  // 4. Refresh the dashboard
  revalidatePath("/member");
  return { success: "Checked out. See you next time!" };
}
