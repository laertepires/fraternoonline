import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function AppointmentDetails() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const mockData = {
    id: 1,
    name: "Maria",
    contact: "maria@email.com",
    date: "2025-08-04 14:00",
    meetingLink: "https://zoom.us/j/123456789",
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      // TODO: call API to mark as complete and save notes
      console.log("Saving notes:", notes);
      toast.success("Appointment marked as completed.");
      navigate("/dashboard"); // or wherever your dashboard is
    } catch (error) {
      toast.error("Error completing the appointment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-6">
      <h1 className="text-2xl font-semibold">Detalhe do atendimento</h1>

      <div>
        <p><strong>Nome:</strong> {mockData.name}</p>
        <p><strong>Contato:</strong> {mockData.contact}</p>
        <p><strong>Data:</strong> {mockData.date}</p>
        <p>
          <strong>Link da gravação:</strong>{" "}
          <a
            href={mockData.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            {mockData.meetingLink}
          </a>
        </p>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium mb-2">
          Observação (optional)
        </label>
        <Textarea
          id="notes"
          placeholder="Notas, obeservações ou feedback"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <Button onClick={handleFinish} disabled={isSubmitting}>
        {isSubmitting ? "Salvando" : "Marcar como completo"}
      </Button>
    </div>
  );
}
