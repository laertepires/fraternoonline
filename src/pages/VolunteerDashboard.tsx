import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { toast } from "sonner";

type Appointment = {
  id: number;
  date: string;
  name?: string;
  contact: string;
  status: "scheduled" | "completed";
};

const mockAppointments: Appointment[] = [
  {
    id: 1,
    date: "2025-08-04 14:00",
    name: "Maria",
    contact: "maria@email.com",
    status: "scheduled",
  },
  {
    id: 2,
    date: "2025-08-01 18:00",
    name: "Anonymous",
    contact: "anon@anon.com",
    status: "completed",
  },
];

export default function VolunteerDashboard() {
  const handleAcceptNext = () => {
    toast.success("New request accepted!");
    // In future: call API and redirect to detail page
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-4">Welcome, Volunteer</h1>

      <div className="mb-6">
        <Button onClick={handleAcceptNext}>Accept Next Request</Button>
      </div>

      <Separator className="mb-6" />

      <div className="space-y-4">
        {mockAppointments.map((appointment) => (
          <Link to={`/atendimento/${appointment.id}`} className="block">
            <Card key={appointment.id}>
              <CardHeader>
                <CardTitle>{appointment.name || "Anonymous"}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {appointment.date} •{" "}
                  {appointment.status === "scheduled"
                    ? "Upcoming"
                    : "Completed"}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Contact: {appointment.contact}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
