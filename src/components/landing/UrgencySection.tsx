import { useState, useEffect } from "react";
import { AlertTriangle, Users, Clock } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

const UrgencySection = () => {
  const [spotsLeft, setSpotsLeft] = useState(47);
  const [membersCount, setMembersCount] = useState(2847);

  // Simulate decreasing spots occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotsLeft((prev) =>
        Math.max(12, prev - (Math.random() > 0.7 ? 1 : 0))
      );
      setMembersCount((prev) => prev + (Math.random() > 0.5 ? 1 : 0));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-secondary">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Alert Badge */}
          <div className="inline-flex items-center gap-2 bg-destructive/20 text-destructive px-4 py-2 rounded-full text-sm font-bold mb-8 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
            ATENÇÃO: Vagas Limitadas
          </div>

          {/* Counter Cards */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-secondary-foreground/10 backdrop-blur rounded-2xl p-6 border border-secondary-foreground/20">
              <Users className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-bold text-secondary-foreground animate-count-pulse">
                {membersCount.toLocaleString()}+
              </div>
              <p className="text-secondary-foreground/70 text-sm mt-1">
                Membros no grupo
              </p>
            </div>
            <div className="bg-primary/20 backdrop-blur rounded-2xl p-6 border border-primary/30">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-bold text-primary animate-count-pulse">
                {spotsLeft}
              </div>
              <p className="text-secondary-foreground/70 text-sm mt-1">
                Vagas restantes hoje
              </p>
            </div>
          </div>

          {/* Urgency Message */}
          <div className="bg-secondary-foreground/5 rounded-2xl p-6 mb-10 border border-secondary-foreground/10">
            <h3 className="text-xl md:text-2xl font-bold text-secondary-foreground mb-3">
              ⚠️ Os cupons acabam rápido.
            </h3>
            <p className="text-secondary-foreground/80 text-lg">
              Quem entra primeiro{" "}
              <span className="text-primary font-bold">paga menos</span>.
              <br className="hidden md:block" />
              Não somos loja — somos um grupo de oportunidades reais.
            </p>
          </div>

          {/* CTA */}
          <WhatsAppButton text="GARANTIR MINHA VAGA" size="xl" />

          <p className="mt-6 text-secondary-foreground/60 text-sm">
            Entrada 100% gratuita • Sem compromisso • Saia quando quiser
          </p>
        </div>
      </div>
    </section>
  );
};

export default UrgencySection;
