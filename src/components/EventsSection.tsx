import { motion } from "framer-motion";
import paixaoImg from "@/assets/paixao-cristo.jpeg";
import totusImg from "@/assets/totus-tuus.jpeg";
import actionImg from "@/assets/action-2025.jpeg";

const events = [
  {
    title: "Paixão de Cristo",
    year: "2025",
    image: paixaoImg,
    description:
      "Atuação na produção do evento e montagem da estrutura técnica, auxiliando na organização operacional, preparação de equipamentos e montagem dos hardwares utilizados na transmissão e captação audiovisual.",
  },
  {
    title: "Totus Tuus",
    year: "2025",
    image: totusImg,
    description:
      "Participação ativa na produção do evento, colaborando na organização técnica, suporte operacional e execução da estrutura audiovisual.",
  },
  {
    title: "Action",
    year: "2025",
    image: actionImg,
    description:
      "Atuação na operação técnica de transmissão ao vivo utilizando vMix, realizando controle de cenas, gerenciamento de overlays, cortes ao vivo e suporte à direção técnica durante o evento.",
  },
];

const EventsSection = () => {
  return (
    <section id="eventos" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-3">Eventos</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
            Produções <span className="text-gradient">Audiovisuais</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              className="group glass rounded-xl overflow-hidden transition-all duration-300 hover:glow-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-display font-semibold text-primary bg-primary/10 backdrop-blur-sm px-3 py-1 rounded-full">
                  {event.year}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-display font-semibold mb-3 text-foreground">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
