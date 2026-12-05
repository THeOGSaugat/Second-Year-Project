import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatVisitDate } from "@/lib/dates";

// Prisma returns Decimal objects for weight/height, so pages convert them with Number() first
export type ProgressRow = {
  id: string;
  recordDate: Date;
  weightKg: number;
  heightCm: number | null;
  notes: string | null;
};

// A member's progress records. Used by the Trainer's member page and the Member dashboard.
export function ProgressTable({ records }: { records: ProgressRow[] }) {
  if (records.length === 0) {
    return <p className="text-sm text-gym-muted">No progress recorded yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-gym-muted">Date</TableHead>
          <TableHead className="text-gym-muted">Weight</TableHead>
          <TableHead className="text-gym-muted">Height</TableHead>
          <TableHead className="text-gym-muted">Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((record) => (
          <TableRow key={record.id}>
            {/* whitespace-normal lets the date and notes wrap, so the table fits on a phone */}
            <TableCell className="font-medium whitespace-normal text-white">
              {formatVisitDate(record.recordDate)}
            </TableCell>
            <TableCell className="text-white">{record.weightKg} kg</TableCell>
            <TableCell className="text-white">
              {record.heightCm === null ? "–" : `${record.heightCm} cm`}
            </TableCell>
            <TableCell className="whitespace-normal text-gym-muted">
              {record.notes ?? "–"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
