import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Sistema de Controle Financeiro",
    description: "Aplicação web para controle financeiro pessoal, permitindo registrar receitas, despesas e acompanhar saldo em tempo real.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://quiet-sfogliatella-9200b4.netlify.app/",
  },
  {
    title: "Site Institucional – Docura da Adri",
    description: "Site institucional para confeitaria com identidade visual personalizada e layout responsivo focado em presença digital profissional.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://docuradaadri.netlify.app/",
  },
  {
    title: "Landing Page – Vortex Digital",
    description: "Landing page estratégica desenvolvida para captação de clientes, com estrutura persuasiva e design moderno.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://vortexdigital.netlify.app/",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projetos" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-3">Portfólio</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
            Projetos em <span className="text-gradient">Destaque</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group glass rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:glow-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div>
                <h3 className="text-lg font-display font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-display font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-display font-semibold text-primary transition-all duration-300 hover:gap-3"
              >
                Ver Projeto <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
