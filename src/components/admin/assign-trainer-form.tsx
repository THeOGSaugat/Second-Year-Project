"use client";

import { useActionState } from "react";
import { UserPlus } from "lucide-react";
import { assignTrainer, type AssignTrainerState } from "@/actions/admin-actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BUTTON_STYLE, ERROR_STYLE, SELECT_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

// One option in a dropdown: the profile id and the text to show
type PersonOption = { id: string; label: string };

type AssignTrainerFormProps = {
  trainers: PersonOption[];
  members: PersonOption[];
};

const initialState: AssignTrainerState = {};

// Form used by the Admin to assign a trainer to a member.
export function AssignTrainerForm({ trainers, members }: AssignTrainerFormProps) {
  // useActionState runs the `assignTrainer` server action and gives back its result
  const [state, formAction, isPending] = useActionState(assignTrainer, initialState);

  // Nothing to assign until at least one trainer and one member exist
  if (trainers.length === 0 || members.length === 0) {
    return (
      <p className="text-sm text-gym-muted">
        You need at least one active Trainer and one active Member. Create them on the User
        Accounts page first.
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="trainerId" className="text-white">
          Trainer
        </Label>
        {/* No default: the Admin must choose.
            The key makes React redraw the dropdown, so after an error it shows the
            previously chosen value again (React ignores a changed defaultValue otherwise). */}
        <select
          key={`trainer-${state.fields?.trainerId ?? ""}`}
          id="trainerId"
          name="trainerId"
          defaultValue={state.fields?.trainerId ?? ""}
          required
          className={SELECT_STYLE}
        >
          <option value="" disabled>
            Select a trainer
          </option>
          {trainers.map((trainer) => (
            <option key={trainer.id} value={trainer.id}>
              {trainer.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="memberId" className="text-white">
          Member
        </Label>
        <select
          key={`member-${state.fields?.memberId ?? ""}`}
          id="memberId"
          name="memberId"
          defaultValue={state.fields?.memberId ?? ""}
          required
          className={SELECT_STYLE}
        >
          <option value="" disabled>
            Select a member
          </option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.label}
            </option>
          ))}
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
        {isPending ? "Assigning..." : "Assign Trainer"}
      </Button>
    </form>
  );
}
