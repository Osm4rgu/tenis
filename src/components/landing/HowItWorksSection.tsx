import { MousePointerClick, MessageCircle, Gift } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

const steps = [
  {
    icon: MousePointerClick,
    number: "1",
    title: "Clique no botão",
    description: "Aperte o botão verde abaixo para acessar o grupo"
  },
  {
    icon: MessageCircle,
    number: "2",
    title: "Entre no WhatsApp",
    description: "Confirme sua entrada no grupo exclusivo"
  },
  {
    icon: Gift,
    number: "3",
    title: "Receba ofertas",
    description: "Pronto! Você já começa a receber as melhores promoções"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Como funciona?
          </h2>
          <p className="text-muted-foreground text-lg">
            Em 3 passos simples você já está economizando
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {/* Connector Line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-primary/30" />
                )}

                {/* Step Circle */}
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-primary text-primary-foreground rounded-full mb-5 shadow-lg shadow-primary/30">
                  <span className="text-2xl font-bold">{step.number}</span>
                  <step.icon className="absolute -bottom-1 -right-1 w-8 h-8 bg-secondary text-secondary-foreground rounded-full p-1.5" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <WhatsAppButton text="QUERO ENTRAR AGORA" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
