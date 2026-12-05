"use client";

import { useActionState } from "react";
import { ClipboardPlus } from "lucide-react";
import { createWorkoutPlan, type CreateWorkoutPlanState } from "@/actions/trainer-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BUTTON_STYLE, ERROR_STYLE, INPUT_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

const initialState: CreateWorkoutPlanState = {};

// Form used by a Trainer to create a workout plan for one member.
export function CreateWorkoutPlanForm({ memberId }: { memberId: string }) {
  // useActionState runs the `createWorkoutPlan` server action and gives back its result
  const [state, formAction, isPending] = useActionState(createWorkoutPlan, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {/* Which member this plan is for (the server checks it is assigned to this trainer) */}
      <input type="hidden" name="memberId" value={memberId} />

      <div className="space-y-2">
        <Label htmlFor="title" className="text-white">
          Title
        </Label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. 4-Week Strength Plan"
          defaultValue={state.fields?.title}
          required
          className={INPUT_STYLE}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="goal" className="text-white">
          Goal <span className="font-normal text-gym-muted">(optional)</span>
        </Label>
        <Input
          id="goal"
          name="goal"
          placeholder="e.g. Build muscle"
          defaultValue={state.fields?.goal}
          className={INPUT_STYLE}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate" className="text-white">
            Start Date
          </Label>
          <Input
            id="startDate"
            name="startDate"
            type="date"
            defaultValue={state.fields?.startDate}
            required
            className={INPUT_STYLE}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate" className="text-white">
            End Date <span className="font-normal text-gym-muted">(optional)</span>
          </Label>
          <Input
            id="endDate"
            name="endDate"
            type="date"
            defaultValue={state.fields?.endDate}
            className={INPUT_STYLE}
          />
        </div>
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
        <ClipboardPlus className="size-5" />
        {isPending ? "Creating..." : "Create Plan"}
      </Button>
    </form>
  );
}
