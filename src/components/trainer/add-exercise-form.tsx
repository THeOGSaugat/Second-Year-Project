"use client";

import { useActionState } from "react";
import { Plus } from "lucide-react";
import { addExercise, type AddExerciseState } from "@/actions/trainer-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BUTTON_STYLE, ERROR_STYLE, INPUT_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

const initialState: AddExerciseState = {};

// Small form inside each day to add one exercise to THAT day.
// Each day has its own copy of this form, with its own message.
export function AddExerciseForm({ dayId }: { dayId: string }) {
  const [state, formAction, isPending] = useActionState(addExercise, initialState);

  // Unique ids per day, so each label points at the right input
  const id = (field: string) => `${field}-${dayId}`;

  return (
    <form action={formAction} className="space-y-3">
      {/* Which day this exercise belongs to (the server checks the trainer owns the plan) */}
      <input type="hidden" name="dayId" value={dayId} />

      <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-1.5">
          <Label htmlFor={id("name")} className="text-white">
            Exercise
          </Label>
          <Input
            id={id("name")}
            name="name"
            placeholder="e.g. Bench Press"
            defaultValue={state.fields?.name}
            required
            className={INPUT_STYLE}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={id("sets")} className="text-white">
            Sets
          </Label>
          <Input
            id={id("sets")}
            name="sets"
            type="number"
            min={1}
            max={20}
            step={1}
            placeholder="3"
            defaultValue={state.fields?.sets}
            required
            className={INPUT_STYLE}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={id("reps")} className="text-white">
            Reps
          </Label>
          <Input
            id={id("reps")}
            name="reps"
            type="number"
            min={1}
            max={100}
            step={1}
            placeholder="10"
            defaultValue={state.fields?.reps}
            required
            className={INPUT_STYLE}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={id("notes")} className="text-white">
          Notes <span className="font-normal text-gym-muted">(optional)</span>
        </Label>
        <Input
          id={id("notes")}
          name="notes"
          placeholder="e.g. Rest 60 seconds between sets"
          defaultValue={state.fields?.notes}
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
        className={`${BUTTON_STYLE} px-4`}
      >
        <Plus className="size-4" />
        {isPending ? "Adding..." : "Add Exercise"}
      </Button>
    </form>
  );
}
