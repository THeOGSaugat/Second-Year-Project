import { prisma } from "@/lib/prisma";

// Finds the ACTIVE assignment between the logged-in trainer (by their User id)
// and a member (by their MemberProfile id).
// Returns null when this member is not assigned to this trainer.
// Used by both the member page and the createWorkoutPlan action.
export async function findActiveAssignment(trainerUserId: string, memberId: string) {
  return prisma.trainerAssignment.findFirst({
    where: { isActive: true, memberId, trainer: { userId: trainerUserId } },
    select: {
      trainerId: true,
      member: { select: { id: true, user: { select: { name: true, email: true } } } },
    },
  });
}
