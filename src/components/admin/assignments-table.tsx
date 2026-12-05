import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// One row of the table: only the fields the table needs
type AssignmentRow = {
  id: string;
  trainerName: string;
  memberName: string;
  assignedDate: Date;
  isActive: boolean;
};

export function AssignmentsTable({ assignments }: { assignments: AssignmentRow[] }) {
  if (assignments.length === 0) {
    return <p className="text-sm text-slate-600">No trainers have been assigned yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-slate-700">Trainer</TableHead>
          <TableHead className="text-slate-700">Member</TableHead>
          <TableHead className="text-slate-700">Assigned</TableHead>
          <TableHead className="text-slate-700">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {assignments.map((assignment) => (
          <TableRow key={assignment.id}>
            <TableCell className="font-medium text-slate-900">{assignment.trainerName}</TableCell>
            <TableCell className="text-slate-900">{assignment.memberName}</TableCell>
            <TableCell className="text-slate-600">
              {assignment.assignedDate.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </TableCell>
            <TableCell>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  assignment.isActive ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-700"
                }`}
              >
                {assignment.isActive ? "Active" : "Inactive"}
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
