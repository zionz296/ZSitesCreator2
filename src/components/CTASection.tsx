import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-surface pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto text-center relative z-10"
      >
        <div className="max-w-2xl mx-auto glass rounded-2xl p-12 glow-lg">
          <Sparkles className="w-10 h-10 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para criar seu site?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Comece agora, é grátis. Sem cadastro, sem cartão de crédito.
          </p>
          <Button
            onClick={() => navigate("/builder")}
            className="bg-gradient-primary text-primary-foreground font-semibold px-8 py-6 text-lg hover:opacity-90 transition-opacity"
          >
            Começar a Criar
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
