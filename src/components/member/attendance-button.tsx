"use client";

import { useActionState } from "react";
import { LogIn, LogOut } from "lucide-react";
import { checkIn, checkOut, type AttendanceState } from "@/actions/member-actions";
import { Button } from "@/components/ui/button";
import { BUTTON_STYLE, ERROR_STYLE, SUCCESS_STYLE } from "@/components/dashboard/styles";

const initialState: AttendanceState = {};

// Runs checkIn or checkOut, depending on which button was pressed
// (the button sends name="intent" with value "in" or "out").
// The previous message is not needed, so the first argument is ignored.
async function attendanceAction(_previousState: AttendanceState, formData: FormData) {
  return formData.get("intent") === "out" ? checkOut() : checkIn();
}

// Shows "Check In" or "Check Out", depending on whether the member is in the gym now.
export function AttendanceButton({ isCheckedIn }: { isCheckedIn: boolean }) {
  const [state, formAction, isPending] = useActionState(attendanceAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {isCheckedIn ? (
        <Button
          type="submit"
          name="intent"
          value="out"
          disabled={isPending}
          className={`${BUTTON_STYLE} px-6`}
        >
          <LogOut className="size-4" />
          {isPending ? "Checking out..." : "Check Out"}
        </Button>
      ) : (
        <Button
          type="submit"
          name="intent"
          value="in"
          disabled={isPending}
          className={`${BUTTON_STYLE} px-6`}
        >
          <LogIn className="size-4" />
          {isPending ? "Checking in..." : "Check In"}
        </Button>
      )}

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
    </form>
  );
}
