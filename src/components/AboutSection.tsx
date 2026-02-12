import { motion } from "framer-motion";
import profileImage from "@/assets/kaua-profile.jpeg";

const AboutSection = () => {
  return (
    <section id="sobre" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-3">Sobre Mim</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
            Quem é <span className="text-gradient">Kauã</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-center">
          <motion.div
            className="md:col-span-3 order-2 md:order-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-5 text-secondary-foreground/80 leading-relaxed">
              <p>
                Sou Desenvolvedor Front-End com foco na criação de landing pages modernas, responsivas e otimizadas para conversão.
              </p>
              <p>
                Além do desenvolvimento web, atuo com produção audiovisual e transmissões ao vivo, colaborando na montagem de estrutura técnica, organização operacional e execução de eventos.
              </p>
              <p>Tenho experiência prática em eventos como:</p>
              <ul className="space-y-2 pl-1">
                {["Paixão de Cristo 2025", "Totus Tuus 2025", "Action 2025"].map((event) => (
                  <li key={event} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="font-display font-medium text-foreground">{event}</span>
                  </li>
                ))}
              </ul>
              <p>
                Meu diferencial é unir tecnologia e audiovisual para criar experiências completas e profissionais.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-2 order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 blur-lg opacity-60" />
              <img
                src={profileImage}
                alt="Kauã Paulino - Desenvolvedor Front-End e Produtor Audiovisual"
                className="relative w-64 md:w-72 rounded-2xl object-cover object-top aspect-[3/4] shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
