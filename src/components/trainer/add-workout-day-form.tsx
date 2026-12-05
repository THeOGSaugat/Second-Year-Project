"use client";

import { useActionState } from "react";
import { CalendarPlus } from "lucide-react";
import { addWorkoutDay, type AddWorkoutDayState } from "@/actions/trainer-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BUTTON_STYLE, ERROR_STYLE, INPUT_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

const initialState: AddWorkoutDayState = {};

// Form to add a day (e.g. "Day 1 – Chest") to a workout plan.
export function AddWorkoutDayForm({ planId }: { planId: string }) {
  const [state, formAction, isPending] = useActionState(addWorkoutDay, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {/* Which plan this day belongs to (the server checks the trainer owns it) */}
      <input type="hidden" name="planId" value={planId} />

      <div className="space-y-2">
        <Label htmlFor="dayNumber" className="text-white">
          Day Number
        </Label>
        <Input
          id="dayNumber"
          name="dayNumber"
          type="number"
          min={1}
          max={100}
          step={1}
          placeholder="e.g. 1"
          defaultValue={state.fields?.dayNumber}
          required
          className={INPUT_STYLE}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="focus" className="text-white">
          Focus <span className="font-normal text-gym-muted">(optional)</span>
        </Label>
        <Input
          id="focus"
          name="focus"
          placeholder="e.g. Chest"
          defaultValue={state.fields?.focus}
          className={INPUT_STYLE}
        />
      </div>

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
        <CalendarPlus className="size-5" />
        {isPending ? "Adding..." : "Add Day"}
      </Button>
    </form>
  );
}
