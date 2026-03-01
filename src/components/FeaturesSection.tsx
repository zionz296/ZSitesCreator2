import { motion } from "framer-motion";
import { Zap, Palette, Globe, Shield, Layers, Infinity } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Geração Instantânea",
    description: "Seu site fica pronto em segundos. Basta descrever e a IA faz o resto.",
  },
  {
    icon: Palette,
    title: "Design Profissional",
    description: "Templates modernos com imagens, animações e tipografia de alta qualidade.",
  },
  {
    icon: Globe,
    title: "100% Responsivo",
    description: "Perfeito em qualquer dispositivo — desktop, tablet ou celular.",
  },
  {
    icon: Infinity,
    title: "Sem Limites",
    description: "Crie quantos sites quiser, sem restrições de uso ou funcionalidades.",
  },
  {
    icon: Layers,
    title: "Código Limpo",
    description: "HTML, CSS e JavaScript otimizados, prontos para publicar em qualquer lugar.",
  },
  {
    icon: Shield,
    title: "Gratuito Para Sempre",
    description: "Sem pegadinhas, sem planos pagos escondidos. Totalmente gratuito.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-surface pointer-events-none" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Tudo que você precisa,{" "}
            <span className="text-gradient">sem pagar nada</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Recursos profissionais que outras plataformas cobram caro. Aqui é grátis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow transition-all">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
