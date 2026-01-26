import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  text: string;
  className?: string;
  size?: "default" | "lg" | "xl";
}

const WhatsAppButton = ({
  text,
  className,
  size = "default"
}: WhatsAppButtonProps) => {
  const whatsappLink = "https://chat.whatsapp.com/EjMrPrS0q9e07Tf2AxKB7P";

  const sizeClasses = {
    default: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-lg",
    xl: "h-16 px-10 text-xl"
  };

  return (
    <Button
      asChild
      className={cn(
        "bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105 animate-pulse-glow",
        sizeClasses[size],
        className
      )}
    >
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        {text}
      </a>
    </Button>
  );
};

export default WhatsAppButton;
