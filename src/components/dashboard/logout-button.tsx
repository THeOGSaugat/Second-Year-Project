import { LogOut } from "lucide-react";
import { logout } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";

// A small form that calls the `logout` server action when submitted.
export function LogoutButton() {
  return (
    <form action={logout}>
      <Button
        type="submit"
        variant="outline"
        className="h-9 rounded-full border-white/20 bg-transparent px-4 font-semibold text-white hover:border-gym-red hover:bg-gym-red hover:text-white"
      >
        <LogOut className="size-4" />
        Logout
      </Button>
    </form>
  );
}
