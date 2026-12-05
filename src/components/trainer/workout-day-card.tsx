import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddExerciseForm } from "@/components/trainer/add-exercise-form";
import { CARD_STYLE } from "@/components/dashboard/styles";

type ExerciseRow = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  notes: string | null;
};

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
        {day.exercises.length === 0 ? (
          <p className="text-sm text-gym-muted">No exercises yet for this day.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gym-muted">Exercise</TableHead>
                <TableHead className="text-gym-muted">Sets</TableHead>
                <TableHead className="text-gym-muted">Reps</TableHead>
                <TableHead className="text-gym-muted">Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {day.exercises.map((exercise) => (
                <TableRow key={exercise.id}>
                  {/* whitespace-normal lets long names wrap, so the table fits on a phone */}
                  <TableCell className="font-medium whitespace-normal text-white">
                    {exercise.name}
                  </TableCell>
                  <TableCell className="text-white">{exercise.sets}</TableCell>
                  <TableCell className="text-white">{exercise.reps}</TableCell>
                  <TableCell className="whitespace-normal text-gym-muted">
                    {exercise.notes ?? "–"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        <div className="border-t border-white/10 pt-5">
          <p className="mb-3 text-sm font-semibold text-white">Add Exercise</p>
          <AddExerciseForm dayId={day.id} />
        </div>
      </CardContent>
    </Card>
  );
}
