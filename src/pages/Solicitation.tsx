import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
// import api from "@/services/api";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().optional(),
  email: z
    .string()
    .optional(),
  message: z.string().optional(),
  whatsapp: z
    .string()
    .min(5, "Entre com um WhatsApp válido"),
  acceptedTerms: z
  .boolean()
  .refine((val) => val === true, {
    message: "Voce deve aceitar os termos para continuar.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function Solicitation() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const [loading, setLoading] = useState(false);

  const acceptedTerms = watch("acceptedTerms");

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
    //   await api.post("/AppointmentRequest", {
    //     name: data.name,
    //     contact: data.contact,
    //     message: data.message,
    //   });

      toast.success("Solicitation sent successfully.");
    } catch (err) {
      toast.error("Failed to send solicitation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-semibold mb-6 text-center">
        Solicitar atendimento fraterno
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label className="mb-1" htmlFor="name">Name (optional)</Label>
          <Input id="name" {...register("name")} />
        </div>

        <div>
          <Label className="mb-1" htmlFor="email">Email</Label>
          <Input id="email" {...register("email")} className="mb-1" />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label className="mb-1" htmlFor="whatsapp">WhatsApp</Label>
          <Input id="whatsapp" {...register("whatsapp")} className="mb-1" />
          {errors.whatsapp && (
            <p className="text-sm text-red-500">{errors.whatsapp.message}</p>
          )}
        </div>

        <div>
          <Label className="mb-1" htmlFor="message">Mensagem (opcional)</Label>
          <Textarea id="message" {...register("message")} />
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            checked={acceptedTerms}
            onCheckedChange={(checked) =>
              setValue("acceptedTerms", checked === true)
            }
          />
          <Label htmlFor="terms" className="text-sm leading-snug mb-1">
            Entendo que esse apoio não substitui o profissional
            cuidados de saúde ou terapia. Aceito os termos de uso e
            política de privacidade.
          </Label>
        </div>
        {errors.acceptedTerms && (
          <p className="text-sm text-red-500">{errors.acceptedTerms.message}</p>
        )}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Enviando..." : "Enviar Solicitação"}
        </Button>
      </form>
    </div>
  );
}
