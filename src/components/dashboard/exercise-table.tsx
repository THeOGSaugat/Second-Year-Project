import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type ExerciseRow = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  notes: string | null;
};

// The exercises of one workout day. Used by the Trainer's plan page and the Member dashboard.
export function ExerciseTable({ exercises }: { exercises: ExerciseRow[] }) {
  if (exercises.length === 0) {
    return <p className="text-sm text-gym-muted">No exercises yet for this day.</p>;
  }

  return (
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
        {exercises.map((exercise) => (
          <TableRow key={exercise.id}>
            {/* whitespace-normal lets long names and notes wrap, so the table fits on a phone */}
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
  );
}
