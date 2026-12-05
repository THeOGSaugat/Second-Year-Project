"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { findActiveAssignment, findOwnedPlan } from "@/lib/trainer-helpers";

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

// ---------------------------------------------------------------------------
// Days and exercises
// ---------------------------------------------------------------------------

// Turns form text like "4" into a whole number between min and max, or null if it is not one
function toWholeNumber(value: string, min: number, max: number) {
  if (!/^\d+$/.test(value)) return null;
  const number = Number(value);
  return number >= min && number <= max ? number : null;
}

// The plan page's address, refreshed after a day or exercise is added
function planPagePath(memberId: string, planId: string) {
  return `/trainer/members/${memberId}/plans/${planId}`;
}

export type AddWorkoutDayState = {
  error?: string;
  success?: string;
  fields?: { dayNumber: string; focus: string };
};

// Called by the "Add Day" form on the plan page
export async function addWorkoutDay(
  _previousState: AddWorkoutDayState,
  formData: FormData,
): Promise<AddWorkoutDayState> {
  // 1. Authorization: only a logged-in Trainer
  const session = await auth();
  if (session?.user?.role !== "TRAINER") {
    return { error: "You are not allowed to change workout plans." };
  }

  // 2. Read the form values
  const planId = String(formData.get("planId") ?? "");
  const dayNumberText = String(formData.get("dayNumber") ?? "").trim();
  const focus = String(formData.get("focus") ?? "").trim();
  const fields = { dayNumber: dayNumberText, focus };

  // 3. The trainer must own this plan (checked on the server)
  const plan = await findOwnedPlan(session.user.id, planId);
  if (!plan) {
    return { error: "You cannot change this workout plan.", fields };
  }

  // 4. Validate: a day number from 1 to 100, not already used in this plan
  const dayNumber = toWholeNumber(dayNumberText, 1, 100);
  if (dayNumber === null) {
    return { error: "Day number must be a whole number from 1 to 100.", fields };
  }
  const existingDay = await prisma.workoutDay.findFirst({
    where: { workoutPlanId: plan.id, dayNumber },
  });
  if (existingDay) {
    return { error: `Day ${dayNumber} already exists in this plan.`, fields };
  }

  // 5. Save the day
  await prisma.workoutDay.create({
    data: { workoutPlanId: plan.id, dayNumber, focus: focus || null },
  });

  // 6. Refresh the plan page, and the member page (it shows how many days each plan has)
  revalidatePath(planPagePath(plan.memberId, plan.id));
  revalidatePath(`/trainer/members/${plan.memberId}`);

  return { success: `Day ${dayNumber} added.` };
}

export type AddExerciseState = {
  error?: string;
  success?: string;
  fields?: { name: string; sets: string; reps: string; notes: string };
};

// Called by the "Add Exercise" form inside each day on the plan page
export async function addExercise(
  _previousState: AddExerciseState,
  formData: FormData,
): Promise<AddExerciseState> {
  // 1. Authorization: only a logged-in Trainer
  const session = await auth();
  if (session?.user?.role !== "TRAINER") {
    return { error: "You are not allowed to change workout plans." };
  }

  // 2. Read the form values
  const dayId = String(formData.get("dayId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const setsText = String(formData.get("sets") ?? "").trim();
  const repsText = String(formData.get("reps") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const fields = { name, sets: setsText, reps: repsText, notes };

  // 3. The day must belong to a plan this trainer owns (checked on the server)
  const day = await prisma.workoutDay.findUnique({
    where: { id: dayId },
    select: { workoutPlanId: true },
  });
  const plan = day ? await findOwnedPlan(session.user.id, day.workoutPlanId) : null;
  if (!day || !plan) {
    return { error: "You cannot change this workout plan.", fields };
  }

  // 4. Validate the values
  if (!name) {
    return { error: "Please enter an exercise name.", fields };
  }
  const sets = toWholeNumber(setsText, 1, 20);
  if (sets === null) {
    return { error: "Sets must be a whole number from 1 to 20.", fields };
  }
  const reps = toWholeNumber(repsText, 1, 100);
  if (reps === null) {
    return { error: "Reps must be a whole number from 1 to 100.", fields };
  }

  // 5. Save the exercise
  await prisma.exercise.create({
    data: { workoutDayId: dayId, name, sets, reps, notes: notes || null },
  });

  // 6. Refresh the plan page
  revalidatePath(planPagePath(plan.memberId, plan.id));

  return { success: `${name} added.` };
}

// ---------------------------------------------------------------------------
// Progress tracking
// ---------------------------------------------------------------------------

// Turns form text like "72.5" into a number between min and max (at most 2 decimal places),
// or null if it is not one. The database stores these as Decimal(5, 2).
function toMeasurement(value: string, min: number, max: number) {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return null;
  const number = Number(value);
  return number >= min && number <= max ? number : null;
}

export type AddProgressRecordState = {
  error?: string;
  success?: string;
  fields?: { weightKg: string; heightCm: string; notes: string };
};

// Called by the "Record Progress" form on /trainer/members/[id]
export async function addProgressRecord(
  _previousState: AddProgressRecordState,
  formData: FormData,
): Promise<AddProgressRecordState> {
  // 1. Authorization: only a logged-in Trainer
  const session = await auth();
  if (session?.user?.role !== "TRAINER") {
    return { error: "You are not allowed to record progress." };
  }

  // 2. Read the form values
  const memberId = String(formData.get("memberId") ?? "");
  const weightText = String(formData.get("weightKg") ?? "").trim();
  const heightText = String(formData.get("heightCm") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const fields = { weightKg: weightText, heightCm: heightText, notes };

  // 3. The member must be actively assigned to THIS trainer (checked on the server)
  const assignment = await findActiveAssignment(session.user.id, memberId);
  if (!assignment) {
    return { error: "This member is not assigned to you.", fields };
  }

  // 4. Validate: weight is required and must be a positive number; height is optional
  const weightKg = toMeasurement(weightText, 1, 500);
  if (weightKg === null) {
    return { error: "Weight must be a positive number from 1 to 500 kg.", fields };
  }
  const heightCm = heightText ? toMeasurement(heightText, 30, 300) : null;
  if (heightText && heightCm === null) {
    return { error: "Height must be a number from 30 to 300 cm.", fields };
  }

  // 5. Save the record (recordDate is set to "now" by the database default)
  await prisma.progressRecord.create({
    data: { memberId, weightKg, heightCm, notes: notes || null },
  });

  // 6. Refresh the trainer's member page and the member's own dashboard
  revalidatePath(`/trainer/members/${memberId}`);
  revalidatePath("/member");

  return { success: `Progress recorded: ${weightKg} kg.` };
}
