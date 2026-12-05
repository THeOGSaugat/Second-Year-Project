import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Role, UserStatus } from "@/generated/prisma/client";

// Only the fields the table needs (the password hash is never sent to the page)
type UserRow = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  createdAt: Date;
};

// Colour of the small role label in each row
const ROLE_BADGE_STYLES: Record<Role, string> = {
  ADMIN: "bg-gym-red text-white",
  TRAINER: "bg-gym-red/15 text-gym-red-light",
  MEMBER: "bg-white/10 text-white",
};

export function UsersTable({ users }: { users: UserRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-gym-muted">Name</TableHead>
          <TableHead className="text-gym-muted">Email</TableHead>
          <TableHead className="text-gym-muted">Role</TableHead>
          <TableHead className="text-gym-muted">Status</TableHead>
          <TableHead className="text-gym-muted">Created</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium text-white">{user.name}</TableCell>
            <TableCell className="text-gym-muted">{user.email}</TableCell>
            <TableCell>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${ROLE_BADGE_STYLES[user.role]}`}
              >
                {user.role}
              </span>
            </TableCell>
            <TableCell className="text-gym-muted">{user.status}</TableCell>
            <TableCell className="text-gym-muted">
              {user.createdAt.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
