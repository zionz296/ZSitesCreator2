import { Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">CriaSite</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 CriaSite. Plataforma gratuita de criação de sites com IA. Desenvolvido por <span className="text-primary font-semibold">Zion</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
