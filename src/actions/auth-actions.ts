"use server";

import { AuthError } from "next-auth";
import { signIn, signOut, WrongPortalError } from "@/auth";
import { findPortal, getPortalForRole } from "@/lib/portals";
import type { Role } from "@/generated/prisma/client";

export type LoginState = {
  error?: string;
  email?: string; // keeps the typed email in the form after a failed attempt
};

// Called by the login form
export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const portal = String(formData.get("portal") ?? ""); // "member", "trainer" or "admin"

  try {
    await signIn("credentials", {
      email,
      password,
      portal,
      redirectTo: "/dashboard", // /dashboard forwards each user to their own role's page
    });
  } catch (error) {
    // Correct password, but this account belongs to another portal
    if (error instanceof WrongPortalError) {
      const rightPortal = getPortalForRole(error.code as Role);
      const thisPortal = findPortal(portal);
      const portalName = thisPortal ? `the ${thisPortal.label}` : "this";
      return {
        error: `This account cannot use ${portalName} portal. Please use the ${rightPortal.label} login.`,
        email,
      };
    }
    // Wrong email or password (or inactive account): one general message
    if (error instanceof AuthError) {
      return { error: "Invalid email or password.", email };
    }
    // A successful signIn() works by throwing a redirect – let Next.js handle it
    throw error;
  }

  return {};
}

// Called by the Logout button: deletes the session cookie and goes to the homepage
export async function logout() {
  await signOut({ redirectTo: "/" });
}
