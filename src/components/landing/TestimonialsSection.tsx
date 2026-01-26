import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ricardo M.",
    role: "Jogador Intermediário",
    content:
      "Economizei mais de R$300 em uma raquete Head que estava procurando há meses. Valeu muito!",
    savings: "R$300"
  },
  {
    name: "Fernanda S.",
    role: "Iniciante",
    content:
      "Comprei meu primeiro kit completo com 40% de desconto. O grupo é sensacional!",
    savings: "40% OFF"
  },
  {
    name: "Carlos A.",
    role: "Jogador Avançado",
    content:
      "As bolas de tênis que pago R$40 encontrei por R$22 no grupo. Agora só compro através das ofertas deles.",
    savings: "45% OFF"
  },
  {
    name: "Ana Paula R.",
    role: "Jogadora Recreativa",
    content:
      "Melhor grupo de WhatsApp que já entrei. Ofertas reais, sem enrolação. Super recomendo!",
    savings: "Vários"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos membros dizem
          </h2>
          <p className="text-muted-foreground text-lg">
            Histórias reais de quem já está economizando
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative bg-card border border-border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-card-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                  {testimonial.savings}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
