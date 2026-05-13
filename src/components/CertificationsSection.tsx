import { motion } from "framer-motion";
import { Brain, Code2, BarChart3, Trophy, Cpu, Puzzle, Wrench, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Diploma in Financial Accounting (DFA)",
    description: "Completed professional training in Financial Accounting, including accounting principles, financial records management, and basic accounting software.",
    icon: BarChart3,
    file: "/certificates/ANURAG_TIWARI_CERTIFICATE_DFA.pdf",
  },
  {
    title: "Building Generative AI Systems",
    description: "Comprehensive certification covering generative AI architectures, prompt engineering, and real-world AI system deployment.",
    icon: Brain,
    file: "/certificates/Building_Generative_AI_Systems.pdf",
  },
  {
    title: "IBM SkillsBuild – Completion Certificate",
    description: "Successfully completed IBM SkillsBuild program covering industry-relevant technology and professional development skills.",
    icon: Cpu,
    file: "/certificates/certificate_IBM.pdf",
  },
  {
    title: "Python for Data Analytics",
    description: "Certification in Python programming for data analysis, covering libraries like Pandas, NumPy, and data visualization techniques.",
    icon: BarChart3,
    file: "/certificates/Python_for_Data_Analytics.pdf",
  },
  {
    title: "CodeX Technical Event – Participation",
    description: "Participated in CodeX, a competitive technical event focused on coding challenges and problem-solving skills.",
    icon: Code2,
    file: "/certificates/CodeX_Participation_Certificate_Anurag.pdf",
  },
  {
    title: "Tech Fest – Participation",
    description: "Active participant in a multi-discipline tech fest showcasing innovation, technical skills, and collaborative projects.",
    icon: Trophy,
    file: "/certificates/TECH_FEST.pdf",
  },
  {
    title: "Puzzle Mania – Participation",
    description: "Competed in Puzzle Mania, a logic and problem-solving competition testing analytical thinking and speed.",
    icon: Puzzle,
    file: "/certificates/Puzzle_Mania.pdf",
  },
  {
    title: "ICAT Participation Certificate (2026)",
    description: "Participated in ICAT, an inter-college academic and technical event showcasing innovation and practical skills (2026).",
    icon: Trophy,
    file: "/certificates/Anurag_Tiwari_Participation_Certificate.pdf",
  },
  {
    title: "SCOA – Participation Certificate",
    description: "Participated in SCOA, a competitive event focused on academic excellence and collaborative problem-solving.",
    icon: Wrench,
    file: "/certificates/SCOA_Participation_Certificate.pdf",
  },
];

const CertificationsSection = () => (
  <section id="certifications" className="section-padding relative">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary font-medium uppercase text-sm tracking-wider mb-2">Recognition</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Certifications & <span className="text-gradient">Achievements</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass rounded-2xl p-6 group hover:border-primary/40 transition-all duration-300 hover:glow-primary flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <cert.icon size={22} className="text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-primary mb-2">{cert.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
              {cert.description}
            </p>
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 font-medium text-sm hover:bg-primary/20 hover:glow-primary transition-all duration-300 hover:scale-[1.02]"
            >
              View Certificate <ExternalLink size={14} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
