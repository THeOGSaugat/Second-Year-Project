import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddExerciseForm } from "@/components/trainer/add-exercise-form";
import { CARD_STYLE } from "@/components/dashboard/styles";
import { ExerciseTable, type ExerciseRow } from "@/components/dashboard/exercise-table";

type WorkoutDayCardProps = {
  day: {
    id: string;
    dayNumber: number;
    focus: string | null;
    exercises: ExerciseRow[];
  };
};

// One day of the plan: its exercises, then a small form to add another exercise.
export function WorkoutDayCard({ day }: WorkoutDayCardProps) {
  return (
    <Card className={CARD_STYLE}>
      <CardHeader className="px-6">
        <CardTitle className="text-lg font-bold">
          Day {day.dayNumber}
          {day.focus && <span className="font-medium text-gym-muted"> – {day.focus}</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 px-6">
        <ExerciseTable exercises={day.exercises} />

        <div className="border-t border-white/10 pt-5">
          <p className="mb-3 text-sm font-semibold text-white">Add Exercise</p>
          <AddExerciseForm dayId={day.id} />
        </div>
      </CardContent>
    </Card>
  );
}
