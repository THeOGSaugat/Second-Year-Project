"use client";

import { useActionState } from "react";
import { UserPlus } from "lucide-react";
import { createUser, type CreateUserState } from "@/actions/user-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BUTTON_STYLE, ERROR_STYLE, INPUT_STYLE, SELECT_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

const initialState: CreateUserState = {};

// Form used by the Admin to create Trainer and Member accounts.
export function CreateUserForm() {
  // useActionState runs the `createUser` server action and gives back its result
  const [state, formAction, isPending] = useActionState(createUser, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">
          Full Name
        </Label>
        <Input
          id="name"
          name="name"
          defaultValue={state.fields?.name}
          required
          className={INPUT_STYLE}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-white">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="name@example.com"
          defaultValue={state.fields?.email}
          required
          className={INPUT_STYLE}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-white">
          Temporary Password
        </Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Minimum 8 characters"
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          required
          className={INPUT_STYLE}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="role" className="text-white">
          Role
        </Label>
        {/* No default role: the Admin must choose one.
            The key makes React redraw the dropdown, so after an error it shows the
            previously chosen role again (React ignores a changed defaultValue otherwise). */}
        <select
          key={`role-${state.fields?.role ?? ""}`}
          id="role"
          name="role"
          defaultValue={state.fields?.role ?? ""}
          required
          className={SELECT_STYLE}
        >
          <option value="" disabled>
            Select a role
          </option>
          <option value="TRAINER">Trainer</option>
          <option value="MEMBER">Member</option>
        </select>
      </div>

      {/* Result message from the server */}
      {state.error && (
        <p
          role="alert"
          className={ERROR_STYLE}
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className={SUCCESS_STYLE}
        >
          {state.success}
        </p>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className={`${BUTTON_STYLE} w-full text-base`}
      >
        <UserPlus className="size-5" />
        {isPending ? "Creating..." : "Create Account"}
      </Button>
    </form>
  );
}
