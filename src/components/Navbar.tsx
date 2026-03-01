import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Cria<span className="text-gradient">Site</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Recursos</a>
          <a href="#examples" className="hover:text-foreground transition-colors">Exemplos</a>
        </div>
        <Button
          onClick={() => navigate("/builder")}
          className="bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          size="sm"
        >
          Começar Grátis
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
