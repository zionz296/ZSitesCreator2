import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Wand2 } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import heroPreview from "@/assets/hero-preview.jpg";

const HeroSection = () => {
  const [prompt, setPrompt] = useState("");
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate("/builder", { state: { prompt } });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] animate-pulse-glow pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-muted-foreground mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
          100% Gratuito · Sem Limites · Profissional
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
          Crie sites incríveis{" "}
          <span className="text-gradient glow-text">com IA</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Descreva o site dos seus sonhos e nossa IA cria em segundos. 
          Moderno, responsivo e totalmente profissional.
        </p>

        <div className="max-w-2xl mx-auto mb-16">
          <div className="relative glass rounded-2xl p-2 glow">
            <div className="flex items-center gap-3">
              <Wand2 className="w-5 h-5 text-primary ml-4 shrink-0" />
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                placeholder="Descreva o site que você quer criar..."
                className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground py-3 text-base"
                maxLength={2000}
              />
              <Button
                onClick={handleCreate}
                className="bg-gradient-primary text-primary-foreground font-semibold px-6 hover:opacity-90 transition-opacity shrink-0"
              >
                Criar Site
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {["Landing page para startup", "Portfolio de fotógrafo", "Loja online moderna"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setPrompt(suggestion)}
                className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative max-w-5xl w-full mx-auto"
      >
        <div className="rounded-xl overflow-hidden border border-border glow-lg">
          <img src={heroPreview} alt="CriaSite interface preview" className="w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
