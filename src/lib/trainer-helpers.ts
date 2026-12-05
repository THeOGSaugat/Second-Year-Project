import { prisma } from "@/lib/prisma";

// Finds the ACTIVE assignment between the logged-in trainer (by their User id)
// and a member (by their MemberProfile id).
// Returns null when this member is not assigned to this trainer.
// Used by the member page, the plan page and the trainer actions.
export async function findActiveAssignment(trainerUserId: string, memberId: string) {
  return prisma.trainerAssignment.findFirst({
    where: { isActive: true, memberId, trainer: { userId: trainerUserId } },
    select: {
      trainerId: true,
      member: { select: { id: true, user: { select: { name: true, email: true } } } },
    },
  });
}

// Finds a workout plan the logged-in trainer OWNS:
// 1. the plan was created by this trainer, and
// 2. its member is still actively assigned to this trainer.
// Returns null otherwise. Used by the plan page and the day/exercise actions.
export async function findOwnedPlan(trainerUserId: string, planId: string) {
  const plan = await prisma.workoutPlan.findFirst({
    where: { id: planId, trainer: { userId: trainerUserId } },
    select: { id: true, title: true, goal: true, startDate: true, endDate: true, memberId: true },
  });
  if (!plan) return null;

  const assignment = await findActiveAssignment(trainerUserId, plan.memberId);
  if (!assignment) return null;

  return { ...plan, member: assignment.member };
}
