import { redirect } from "next/navigation";

// /login has no form of its own: it opens the Member portal, the one most people use.
// The Trainer and Admin portals are at /login/trainer and /login/admin.
export default function LoginPage() {
  redirect("/login/member");
}
