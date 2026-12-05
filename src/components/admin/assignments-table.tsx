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
    return <p className="text-sm text-gym-muted">No trainers have been assigned yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-gym-muted">Trainer</TableHead>
          <TableHead className="text-gym-muted">Member</TableHead>
          <TableHead className="text-gym-muted">Assigned</TableHead>
          <TableHead className="text-gym-muted">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {assignments.map((assignment) => (
          <TableRow key={assignment.id}>
            <TableCell className="font-medium text-white">{assignment.trainerName}</TableCell>
            <TableCell className="text-white">{assignment.memberName}</TableCell>
            <TableCell className="text-gym-muted">
              {assignment.assignedDate.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </TableCell>
            <TableCell>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  assignment.isActive ? "bg-green-500/15 text-green-300" : "bg-white/10 text-gym-muted"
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
