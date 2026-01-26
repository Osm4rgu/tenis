import WhatsAppButton from "./WhatsAppButton";

const FinalCTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tennis Ball Emoji Decoration */}
          <div className="text-6xl mb-6">🎾</div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6 leading-tight">
            Pronto para pagar menos em{" "}
            <span className="text-primary">tudo de tênis</span>?
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Entre agora no grupo exclusivo e comece a receber as melhores
            ofertas diretamente no seu WhatsApp.
          </p>

          {/* CTA Button */}
          <WhatsAppButton
            text="QUERO ENTRAR NO GRUPO DE OFERTAS 🎾"
            size="xl"
            className="mb-6"
          />

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">✅ Gratuito</span>
            <span className="flex items-center gap-2">✅ Sem spam</span>
            <span className="flex items-center gap-2">✅ Ofertas reais</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
