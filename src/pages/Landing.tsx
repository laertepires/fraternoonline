import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-blue-100 to-white">
      <h1 className="text-4xl font-bold mb-4">
        Bem-vindo ao atendimento fraterno
      </h1>

      <p className="text-gray-700 max-w-xl mb-4">
        Este é um espaço para você ser ouvido com respeito, carinho e
        confidencialidade. O apoio fraterno é uma escuta espiritual e
        emocional, baseada no amor e na solidariedade.
      </p>

      <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm text-sm text-gray-600 max-w-md mb-8">
        <strong className="block text-blue-700 mb-1">Importante:</strong>
        Este atendimento não substitui o acompanhamento com profissionais da
        saúde (como médicos, psicólogos ou terapeutas). Trata-se de um
        acolhimento complementar de caráter espiritual e fraterno.
      </div>

      <Button size="lg" onClick={() => navigate("/solicitar")}>
        Quero solicitar apoio
      </Button>
    </div>
  );
}
