import { CheckCircle, Zap, Wallet, Target } from "lucide-react";

const benefits = [
  {
    icon: CheckCircle,
    title: "Ofertas Exclusivas",
    description: "Acesso a promoções que só os membros do grupo recebem"
  },
  {
    icon: Zap,
    title: "Cupons Relâmpago",
    description: "Descontos que aparecem e esgotam em minutos"
  },
  {
    icon: Wallet,
    title: "Economia Real",
    description: "Raquetes, tênis e acessórios com preços que você nunca viu"
  },
  {
    icon: Target,
    title: "100% Focado em Tênis",
    description: "Conteúdo especializado para quem ama o esporte"
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Por que entrar no{" "}
            <span className="text-primary">Clube dos Tenistas</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Junte-se a milhares de jogadores que já economizam todos os dias
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group relative bg-card border border-border rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-2xl mb-5 transition-transform duration-300 group-hover:scale-110">
                <benefit.icon className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-card-foreground mb-3">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
