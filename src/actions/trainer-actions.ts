"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { findActiveAssignment } from "@/lib/trainer-helpers";

export type CreateWorkoutPlanState = {
  error?: string;
  success?: string;
  // the typed values, so the form keeps them when there is an error
  fields?: { title: string; goal: string; startDate: string; endDate: string };
};

// A date from <input type="date"> looks like "2026-12-05"
function isValidDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(value).getTime());
}

// Called by the "Create Workout Plan" form on /trainer/members/[id]
export async function createWorkoutPlan(
  _previousState: CreateWorkoutPlanState,
  formData: FormData,
): Promise<CreateWorkoutPlanState> {
  // 1. Authorization: only a logged-in Trainer may create workout plans
  const session = await auth();
  if (session?.user?.role !== "TRAINER") {
    return { error: "You are not allowed to create workout plans." };
  }

  // 2. Read the form values
  const memberId = String(formData.get("memberId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const goal = String(formData.get("goal") ?? "").trim();
  const startDate = String(formData.get("startDate") ?? "");
  const endDate = String(formData.get("endDate") ?? "");
  const fields = { title, goal, startDate, endDate };

  // 3. The member must be actively assigned to THIS trainer
  //    (checked on the server, so a tampered memberId is rejected)
  const assignment = await findActiveAssignment(session.user.id, memberId);
  if (!assignment) {
    return { error: "This member is not assigned to you.", fields };
  }

  // 4. Validate the values
  if (!title) {
    return { error: "Please enter a plan title.", fields };
  }
  if (!isValidDate(startDate)) {
    return { error: "Please choose a valid start date.", fields };
  }
  if (endDate && !isValidDate(endDate)) {
    return { error: "Please choose a valid end date.", fields };
  }
  // Dates in "YYYY-MM-DD" form can be compared as text
  if (endDate && endDate < startDate) {
    return { error: "The end date cannot be before the start date.", fields };
  }

  // 5. Save the plan, linked to this trainer and this member
  await prisma.workoutPlan.create({
    data: {
      trainerId: assignment.trainerId,
      memberId,
      title,
      goal: goal || null, // optional: empty means "no goal"
      startDate: new Date(startDate),
      endDate: endDate ? new Date(endDate) : null, // optional
    },
  });

  // 6. Refresh the member's page so the new plan appears in the list
  revalidatePath(`/trainer/members/${memberId}`);

  return { success: `Workout plan "${title}" created.` };
}
