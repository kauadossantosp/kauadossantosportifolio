import { motion } from "framer-motion";
import { MessageCircle, Instagram, Mail, Linkedin, Github, FileDown } from "lucide-react";

const contacts = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "62 99159-8301",
    href: "https://wa.me/5562991598301",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@kauadossantos._",
    href: "https://instagram.com/kauadossantos._",
  },
  {
    icon: Mail,
    label: "Email",
    value: "santospaulinokaua@gmail.com",
    href: "mailto:santospaulinokaua@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Kauã Paulino",
    href: "https://www.linkedin.com/in/kauadossantospaulino",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "kauadossantosp",
    href: "https://github.com/kauadossantosp",
  },
];

const ContactSection = () => {
  return (
    <section id="contato" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-3">Contato</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Vamos <span className="text-gradient">Conversar</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            Disponível para projetos, freelas, eventos e oportunidades profissionais.
          </p>
          <motion.a
            href="/Curriculo_Kaua_Santos_Paulino.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-display font-semibold text-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/25 mb-12"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FileDown className="w-4 h-4" />
            Baixar Currículo
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl px-6 py-5 flex items-center gap-4 transition-all duration-300 hover:glow-border hover:scale-[1.02] group overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <c.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left min-w-0">
                <p className="text-xs text-muted-foreground font-display uppercase tracking-wider">{c.label}</p>
                <p className="text-sm font-display font-semibold text-foreground truncate">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
