import { motion } from "framer-motion";

const examples = [
  { prompt: "Crie uma landing page para uma startup de IA", type: "Landing Page" },
  { prompt: "Portfolio minimalista para designer UX", type: "Portfolio" },
  { prompt: "Loja de roupas moderna com carrinho", type: "E-commerce" },
  { prompt: "Blog de tecnologia com layout magazine", type: "Blog" },
];

const ExamplesSection = () => {
  return (
    <section id="examples" className="py-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Veja o que é <span className="text-gradient">possível</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Exemplos reais de sites criados com apenas um prompt.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {examples.map((example, i) => (
            <motion.div
              key={example.type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono px-2 py-1 rounded bg-primary/10 text-primary">
                  {example.type}
                </span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-destructive/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                  <div className="w-2 h-2 rounded-full bg-green-500/60" />
                </div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                <span className="text-primary">→</span> {example.prompt}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamplesSection;
