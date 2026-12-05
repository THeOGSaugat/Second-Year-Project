"use client";

import { useActionState } from "react";
import { Scale } from "lucide-react";
import { addProgressRecord, type AddProgressRecordState } from "@/actions/trainer-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BUTTON_STYLE,
  ERROR_STYLE,
  INPUT_STYLE,
  SUCCESS_STYLE,
} from "@/components/dashboard/styles";

const initialState: AddProgressRecordState = {};

// Form used by a Trainer to record a member's weight / height.
export function RecordProgressForm({ memberId }: { memberId: string }) {
  const [state, formAction, isPending] = useActionState(addProgressRecord, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {/* Which member this is for (the server checks they are assigned to this trainer) */}
      <input type="hidden" name="memberId" value={memberId} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="weightKg" className="text-white">
            Weight (kg)
          </Label>
          <Input
            id="weightKg"
            name="weightKg"
            type="number"
            min={1}
            max={500}
            step={0.01}
            placeholder="e.g. 72.5"
            defaultValue={state.fields?.weightKg}
            required
            className={INPUT_STYLE}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="heightCm" className="text-white">
            Height (cm) <span className="font-normal text-gym-muted">(optional)</span>
          </Label>
          <Input
            id="heightCm"
            name="heightCm"
            type="number"
            min={30}
            max={300}
            step={0.01}
            placeholder="e.g. 175"
            defaultValue={state.fields?.heightCm}
            className={INPUT_STYLE}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes" className="text-white">
          Notes <span className="font-normal text-gym-muted">(optional)</span>
        </Label>
        <Input
          id="notes"
          name="notes"
          placeholder="e.g. Lost 1 kg since last month"
          defaultValue={state.fields?.notes}
          className={INPUT_STYLE}
        />
      </div>

      {/* Result message from the server */}
      {state.error && (
        <p role="alert" className={ERROR_STYLE}>
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className={SUCCESS_STYLE}>
          {state.success}
        </p>
      )}

      <Button type="submit" disabled={isPending} className={`${BUTTON_STYLE} w-full text-base`}>
        <Scale className="size-5" />
        {isPending ? "Saving..." : "Save Progress"}
      </Button>
    </form>
  );
}
