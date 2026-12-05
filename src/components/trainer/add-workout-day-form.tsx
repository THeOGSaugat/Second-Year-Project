"use client";

import { useActionState } from "react";
import { CalendarPlus } from "lucide-react";
import { addWorkoutDay, type AddWorkoutDayState } from "@/actions/trainer-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AddWorkoutDayState = {};

// Form to add a day (e.g. "Day 1 – Chest") to a workout plan.
export function AddWorkoutDayForm({ planId }: { planId: string }) {
  const [state, formAction, isPending] = useActionState(addWorkoutDay, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {/* Which plan this day belongs to (the server checks the trainer owns it) */}
      <input type="hidden" name="planId" value={planId} />

      <div className="space-y-2">
        <Label htmlFor="dayNumber" className="text-slate-900">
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
          className="h-11 bg-white text-slate-900"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="focus" className="text-slate-900">
          Focus <span className="font-normal text-slate-500">(optional)</span>
        </Label>
        <Input
          id="focus"
          name="focus"
          placeholder="e.g. Chest"
          defaultValue={state.fields?.focus}
          className="h-11 bg-white text-slate-900"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800"
        >
          {state.success}
        </p>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="h-11 w-full text-base font-semibold hover:bg-brand-red-dark"
      >
        <CalendarPlus className="size-5" />
        {isPending ? "Adding..." : "Add Day"}
      </Button>
    </form>
  );
}
