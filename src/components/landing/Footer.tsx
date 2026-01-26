import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 bg-secondary border-t border-border">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Disclaimer */}
          <div className="flex items-center justify-center gap-2 text-secondary-foreground/60 text-sm mb-6">
            <Shield className="w-4 h-4" />
            <span>Não somos loja. Apenas compartilhamos ofertas e cupons.</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-secondary-foreground/50 mb-6">
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contato
            </a>
          </div>

          {/* Copyright */}
          <p className="text-secondary-foreground/40 text-xs">
            © {new Date().getFullYear()} Clube dos Tenistas. Todos os direitos
            reservados.
          </p>

          {/* Compliance Note */}
          <p className="text-secondary-foreground/30 text-xs mt-4 max-w-xl mx-auto">
            Este site não é afiliado ao WhatsApp Inc. As ofertas compartilhadas
            são de responsabilidade dos vendedores originais.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
