import type { Role } from "@/generated/prisma/client";

// The three login portals: /login/member, /login/trainer and /login/admin.
// Each portal only lets in accounts with the matching role.
export const PORTALS = [
  {
    slug: "member",
    role: "MEMBER",
    label: "Member",
    title: "Member login",
    description: "See your workout plan, check in and track your progress.",
  },
  {
    slug: "trainer",
    role: "TRAINER",
    label: "Trainer",
    title: "Trainer login",
    description: "Manage your members' workout plans and record their progress.",
  },
  {
    slug: "admin",
    role: "ADMIN",
    label: "Admin",
    title: "Admin login",
    description: "Manage user accounts and assign trainers to members.",
  },
] as const satisfies readonly { slug: string; role: Role; label: string; title: string; description: string }[];

export type Portal = (typeof PORTALS)[number];

// "trainer" -> the Trainer portal, or undefined if there is no such portal
export function findPortal(slug: string) {
  return PORTALS.find((portal) => portal.slug === slug);
}

// The portal where an account with this role must log in
export function getPortalForRole(role: Role) {
  return PORTALS.find((portal) => portal.role === role)!;
}
