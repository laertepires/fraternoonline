import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(4, "Senha deve ter pelo menos 4 caracteres"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    try {
      // TODO: Connect to your API
      console.log("Logging in with:", data);
      toast.success("Login successful!");
      navigate("/painel"); // Redirect to dashboard
    } catch (error) {
      toast.error("Login failed.");
    } finally {
      setLoading(false);
      navigate("/painel"); // Redirect to dashboard
    }
  };

  return (
    <div className="max-w-sm mx-auto py-10 min-h-screen">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label className="mb-1" htmlFor="email">
            Email
          </Label>
          <Input
            className="mb-1"
            id="email"
            type="email"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label className="mb-1" htmlFor="password">
            Senha
          </Label>
          <Input
            className="mb-1"
            id="password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
