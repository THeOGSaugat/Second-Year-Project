"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type AssignTrainerState = {
  error?: string;
  success?: string;
  // the chosen values, so the form keeps them when there is an error
  fields?: { trainerId: string; memberId: string };
};

// Called by the "Assign Trainer" form on /admin/assignments
export async function assignTrainer(
  _previousState: AssignTrainerState,
  formData: FormData,
): Promise<AssignTrainerState> {
  // 1. Authorization: only a logged-in Admin may assign trainers
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return { error: "You are not allowed to assign trainers." };
  }

  // 2. Read the form values (these are profile ids)
  const trainerId = String(formData.get("trainerId") ?? "");
  const memberId = String(formData.get("memberId") ?? "");
  const fields = { trainerId, memberId };

  if (!trainerId || !memberId) {
    return { error: "Please select both a trainer and a member.", fields };
  }

  // 3. Both profiles must exist and belong to ACTIVE accounts
  //    (checked on the server, so a tampered form cannot assign someone invalid)
  const trainer = await prisma.trainerProfile.findUnique({
    where: { id: trainerId },
    select: { user: { select: { name: true, status: true } } },
  });
  if (!trainer || trainer.user.status !== "ACTIVE") {
    return { error: "Please select a valid trainer.", fields };
  }

  const member = await prisma.memberProfile.findUnique({
    where: { id: memberId },
    select: { user: { select: { name: true, status: true } } },
  });
  if (!member || member.user.status !== "ACTIVE") {
    return { error: "Please select a valid member.", fields };
  }

  // 4. No duplicates: this trainer must not already be actively assigned to this member
  const existingAssignment = await prisma.trainerAssignment.findFirst({
    where: { trainerId, memberId, isActive: true },
  });
  if (existingAssignment) {
    return {
      error: `${trainer.user.name} is already assigned to ${member.user.name}.`,
      fields,
    };
  }

  // 5. Save the assignment (assignedDate and isActive are filled in automatically)
  await prisma.trainerAssignment.create({
    data: { trainerId, memberId },
  });

  // 6. Refresh the assignments table on the page
  revalidatePath("/admin/assignments");

  return { success: `${trainer.user.name} is now assigned to ${member.user.name}.` };
}
