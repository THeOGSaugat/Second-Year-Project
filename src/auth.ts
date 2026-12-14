import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { findPortal } from "@/lib/portals";

// Thrown when the email and password are correct, but the account belongs to another portal
// (e.g. a Trainer trying to log in on the Member portal).
// `code` holds the account's real role, so the login form can point to the right portal.
export class WrongPortalError extends CredentialsSignin {
  constructor(role: string) {
    super();
    this.code = role; // "ADMIN", "TRAINER" or "MEMBER"
  }
}

// Auth.js configuration – the heart of login, logout and sessions.
export const { handlers, auth, signIn, signOut } = NextAuth({
  // The session is stored in an encrypted, httpOnly cookie (a JWT).
  // The email + password (Credentials) provider works with JWT sessions,
  // so no Session table is needed in the database.
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // the user is logged out automatically after 8 hours
  },

  // Use our own login page instead of the Auth.js default page
  pages: { signIn: "/login" },

  // The project runs on localhost (it is not deployed), so trust the local host name
  trustHost: true,

  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
        portal: {}, // which login portal was used: "member", "trainer" or "admin"
      },

      // Runs when someone submits the login form.
      // Returns the user if the email and password are correct, otherwise null.
      async authorize(credentials) {
        const email = String(credentials.email ?? "").trim().toLowerCase();
        const password = String(credentials.password ?? "");
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({ where: { email } });

        // Unknown email, inactive account and wrong password all give the SAME result,
        // so nobody can find out which emails are registered.
        if (!user || user.status !== "ACTIVE") return null;

        // Compare the typed password with the stored bcrypt hash
        const passwordMatches = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatches) return null;

        // Each portal only accepts its own role. This is checked AFTER the password,
        // so the message never reveals anything to someone who does not know the password.
        const portal = findPortal(String(credentials.portal ?? ""));
        if (!portal || portal.role !== user.role) {
          throw new WrongPortalError(user.role);
        }

        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
  ],

  callbacks: {
    // When the user logs in, save their id and role inside the encrypted session cookie
    jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role;
      }
      return token;
    },

    // Make the id and role available everywhere through auth()
    session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },
});
