import { motion } from "framer-motion";
import { Code, Video } from "lucide-react";

const devSkills = ["HTML5", "CSS3", "JavaScript", "Responsividade", "UI/UX", "Git", "Landing Pages"];
const avSkills = ["vMix", "Transmissão ao Vivo", "Operação Técnica", "Montagem de Estrutura", "Produção de Eventos", "Configuração de Streaming"];

const SkillsSection = () => {
  return (
    <section id="competencias" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
            Competências <span className="text-gradient">Técnicas</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="glass rounded-xl p-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold">Desenvolvimento</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {devSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-display font-medium rounded-lg bg-secondary text-secondary-foreground border border-border/50 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass rounded-xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Video className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-xl font-display font-semibold">Audiovisual</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {avSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-display font-medium rounded-lg bg-secondary text-secondary-foreground border border-border/50 transition-all duration-300 hover:border-accent/40 hover:bg-accent/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
