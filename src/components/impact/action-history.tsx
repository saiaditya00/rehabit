import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { challenges, user } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";

export default function ActionHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Action History</CardTitle>
        <CardDescription>
          A log of all the sustainable actions you've taken.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead className="text-right">Points</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {user.actions.map((action) => {
              const challenge = challenges.find(
                (c) => c.id === action.challengeId
              );
              return (
                <TableRow key={action.id}>
                  <TableCell className="font-medium">
                    {challenge?.title || "Unknown Action"}
                  </TableCell>
                  <TableCell className="text-right font-bold text-primary">
                    +{action.points}
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {formatDistanceToNow(new Date(action.date), {
                      addSuffix: true,
                    })}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
